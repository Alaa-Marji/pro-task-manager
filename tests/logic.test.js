import { addTask, toggleTask } from '../src/logic.js';

test('إضافة مهمة صحيحة للقائمة', () => {
  const result = addTask([], 'تجهيز خط الإنتاج');
  expect(result.length).toBe(1);
  expect(result[0].title).toBe('تجهيز خط الإنتاج');
});

test('رفض إضافة مهمة فارغة', () => {
  expect(() => addTask([], '   ')).toThrow();
});

test('تغيير حالة اكتمال المهمة', () => {
  const initial = [{ id: 1, title: 'اختبار', completed: false }];
  const updated = toggleTask(initial, 1);
  expect(updated[0].completed).toBe(true);
});
