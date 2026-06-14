import { useState } from 'react'
import { KioskLayout } from '../widgets/KioskLayout'

interface Group {
  id: number
  name: string
  period: string
}

interface Lesson {
  day: string
  date: string
  time: string
  topic: string
  type: string
  teacher: string
  room: string
}

const groups: Group[] = [
  { id: 1, name: 'Группа А-1', period: '01.06.2026 — 30.06.2026' },
  { id: 2, name: 'Группа Б-2', period: '15.06.2026 — 15.07.2026' },
  { id: 3, name: 'Группа В-3', period: '01.07.2026 — 31.07.2026' },
  { id: 4, name: 'Группа Г-4', period: '10.07.2026 — 10.08.2026' },
]

const lessons: Record<number, Lesson[]> = {
  1: [
    { day: 'ПН', date: '10.06', time: '09:00—10:30', topic: 'Математика', type: 'Лекция', teacher: 'Иванов И.И.', room: 'Ауд. 201' },
    { day: 'ВТ', date: '11.06', time: '09:00—10:30', topic: 'Физика', type: 'Практика', teacher: 'Петров П.П.', room: 'Ауд. 205' },
    { day: 'СР', date: '12.06', time: '10:00—11:30', topic: 'Химия', type: 'Лабораторная', teacher: 'Сидоров С.С.', room: 'Ауд. 301' },
    { day: 'ЧТ', date: '13.06', time: '09:00—10:30', topic: 'Информатика', type: 'Лекция', teacher: 'Иванов И.И.', room: 'Ауд. 201' },
    { day: 'ПТ', date: '14.06', time: '09:00—10:30', topic: 'Математика', type: 'Практика', teacher: 'Козлов К.К.', room: 'Ауд. 202' },
    { day: 'ПН', date: '17.06', time: '09:00—10:30', topic: 'Физика', type: 'Лекция', teacher: 'Петров П.П.', room: 'Ауд. 205' },
    { day: 'ВТ', date: '18.06', time: '10:00—11:30', topic: 'Химия', type: 'Практика', teacher: 'Сидоров С.С.', room: 'Ауд. 301' },
  ],
  2: [
    { day: 'ПН', date: '17.06', time: '09:00—10:30', topic: 'Экономика', type: 'Лекция', teacher: 'Васильев В.В.', room: 'Ауд. 101' },
    { day: 'СР', date: '19.06', time: '09:00—10:30', topic: 'Менеджмент', type: 'Практика', teacher: 'Андреев А.А.', room: 'Ауд. 102' },
  ],
  3: [
    { day: 'ПН', date: '01.07', time: '09:00—10:30', topic: 'Программирование', type: 'Лекция', teacher: 'Соколов С.С.', room: 'Ауд. 401' },
    { day: 'ВТ', date: '02.07', time: '09:00—10:30', topic: 'Базы данных', type: 'Практика', teacher: 'Соколов С.С.', room: 'Ауд. 401' },
    { day: 'СР', date: '03.07', time: '10:00—11:30', topic: 'Веб-технологии', type: 'Лекция', teacher: 'Морозов М.М.', room: 'Ауд. 402' },
  ],
  4: [
    { day: 'ПН', date: '10.07', time: '09:00—10:30', topic: 'Английский язык', type: 'Практика', teacher: 'Белова Б.Б.', room: 'Ауд. 501' },
    { day: 'СР', date: '12.07', time: '09:00—10:30', topic: 'Деловой этикет', type: 'Лекция', teacher: 'Белова Б.Б.', room: 'Ауд. 501' },
  ],
}

export function SchedulePage() {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)

  if (selectedGroup) {
    const schedule = lessons[selectedGroup.id] ?? []
    return (
      <KioskLayout title={selectedGroup.name} backTo="/schedule">
        <div className="flex flex-col gap-[6px]">
          <div className="grid grid-cols-[80px_120px_1fr] gap-x-4 gap-y-0 rounded-[--radius-card] bg-[#F5F7FA] px-6 py-4 text-[18px] font-semibold text-text-body">
            <span>День</span>
            <span>Время</span>
            <span>Занятие</span>
          </div>
          {schedule.map((l, i) => (
            <div
              key={i}
              className="grid grid-cols-[80px_120px_1fr] gap-x-4 gap-y-0 border-b border-divider px-6 py-5 last:border-b-0"
            >
              <div>
                <div className="text-[20px] font-semibold text-primary">{l.day}</div>
                <div className="text-[18px] text-text-body">{l.date}</div>
              </div>
              <div className="text-[22px] font-medium text-text-body">{l.time}</div>
              <div>
                <div className="text-[24px] font-semibold text-text-heading">{l.topic}</div>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-[18px] text-text-body">
                  <span>{l.type}</span>
                  <span>{l.teacher}</span>
                  <span>{l.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </KioskLayout>
    )
  }

  return (
    <KioskLayout title="Расписание занятий" backTo="/">
      <div className="flex flex-col gap-4">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setSelectedGroup(g)}
            className="flex flex-col gap-2 rounded-[--radius-card] border border-divider px-8 py-7 text-left active:border-primary active:bg-[#F0F4FA] transition-colors duration-150"
          >
            <div className="text-[30px] font-semibold text-text-heading">{g.name}</div>
            <div className="text-[20px] text-text-body">{g.period}</div>
          </button>
        ))}
      </div>
    </KioskLayout>
  )
}
