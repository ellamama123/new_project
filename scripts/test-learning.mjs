import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

// Chạy logic TypeScript thật, không sao chép implementation vào test.
// Đây là unit test; không thay thế kiểm tra hook/UI trên trình duyệt.
function loadModule(path, dependencies = {}) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  const exports = {}
  vm.runInNewContext(compiled, {
    exports, setTimeout, clearTimeout,
    require: name => {
      if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`)
      return dependencies[name]
    },
  }, { filename: path })
  return exports
}
const { validateForm, formReducer, initialForm } = loadModule('src/components/interview/formModel.ts')
const data = loadModule('src/data/products.ts')
const { fetchProducts } = loadModule('src/services/productApi.ts', { '../data/products': data })
const { interviewQuestions } = loadModule('src/data/interviewQuestions.ts')

test('form validates blank and valid input', () => {
  assert.ok(validateForm(' ', 'bad').name)
  assert.ok(validateForm('An', 'bad').email)
  assert.equal(Object.keys(validateForm(' An ', 'an@example.com')).length, 0)
})
test('reducer preserves old state, supports validation and reset', () => {
  const failed = formReducer(initialForm, { type: 'submit' })
  assert.equal(failed.submitted, false)
  assert.ok(failed.errors.name)
  const named = formReducer(failed, { type: 'change', field: 'name', value: 'An' })
  assert.equal(failed.name, '')
  assert.equal(named.errors.name, undefined)
  const ready = formReducer(named, { type: 'change', field: 'email', value: 'an@example.com' })
  assert.equal(formReducer(ready, { type: 'submit' }).submitted, true)
  assert.equal(formReducer(ready, { type: 'reset' }), initialForm)
})
test('API returns independent products and handles empty search', async () => {
  const result = await fetchProducts({ delayMs: 0 })
  assert.equal(result.length, data.products.length)
  assert.notEqual(result[0], data.products[0])
  assert.equal((await fetchProducts({ query: '___no_product___', delayMs: 0 })).length, 0)
})
test('API searches without case or accents', async () => {
  const query = data.products[0].name.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Đ/g, 'D')
  const result = await fetchProducts({ query, delayMs: 0 })
  assert.ok(result.some(product => product.id === data.products[0].id))
})
test('API rejects simulated failure', async () => {
  await assert.rejects(fetchProducts({ shouldFail: true, delayMs: 0 }), /Không thể tải/)
})
test('API abort rejects both pending and pre-aborted requests', async () => {
  const controller = new AbortController()
  const pending = fetchProducts({ signal: controller.signal, delayMs: 10000 })
  controller.abort()
  await assert.rejects(pending, error => error.name === 'AbortError')
  await assert.rejects(fetchProducts({ signal: controller.signal }), error => error.name === 'AbortError')
})
test('question bank has unique questions and complete learning content', () => {
  assert.equal(new Set(interviewQuestions.map(item => item.question)).size, interviewQuestions.length)
  for (const item of interviewQuestions) {
    for (const key of ['category', 'question', 'answer', 'example', 'followUp']) assert.ok(item[key]?.trim())
  }
})

const { quizOptions } = loadModule('src/data/quizOptions.ts')
const quiz = loadModule('src/components/interview/quizModel.ts', {
  '../../data/interviewQuestions': { interviewQuestions },
  '../../data/quizOptions': { quizOptions },
})
test('all interview questions have three distinct options and one correct choice', () => {
  assert.equal(quiz.quizQuestions.length, interviewQuestions.length)
  for (const question of quiz.quizQuestions) {
    assert.equal(new Set(question.options.map(option => option.text)).size, 3)
    assert.equal(question.options.filter(option => option.id === question.correctId).length, 1)
  }
})
test('quiz grades the first answer only and rejects invalid choices', () => {
  const initial = quiz.emptyProgress()
  const first = quiz.quizQuestions[0]
  const correct = quiz.answerQuestion(initial, first.id, first.correctId)
  assert.equal(quiz.getScore(initial), 0)
  assert.equal(quiz.getScore(correct), 1)
  assert.equal(quiz.answerQuestion(correct, first.id, 1), correct)
  assert.equal(quiz.answerQuestion(initial, first.id, 9), initial)
  const wrong = quiz.answerQuestion(initial, first.id, 1)
  assert.equal(quiz.getScore(wrong), 0)
  assert.equal(quiz.answerQuestion(wrong, first.id, 0), wrong)
})
test('quiz restores position and answers, discarding corrupt storage', () => {
  const first = quiz.quizQuestions[0]
  const second = quiz.quizQuestions[1]
  const restored = quiz.parseProgress(JSON.stringify({ version: 1, current: second.id, answers: { [first.id]: 0, [second.id]: 42, missing: 1 } }))
  assert.equal(restored.current, second.id)
  assert.equal(restored.answers[first.id], 0)
  assert.equal(Object.keys(restored.answers).length, 1)
  for (const raw of ['bad json', 'null', '{"version":2}', '{"version":1,"answers":null}']) {
    assert.equal(Object.keys(quiz.parseProgress(raw).answers).length, 0)
  }
})
