import React from 'react'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Plus, Pencil, Trash2, ArrowLeft, Download } from 'lucide-react'
import type { ApiLessonFull, CreateLessonDto } from '../../../api/dto/groups.dto'
import { Api } from '../../../api'
import { queryKeys } from '../../../api/keys'
import {
  useLessons,
  useCreateLesson,
  useUpdateLesson,
  useDeleteLesson,
} from '../../../hooks/queries/useLessons'
import { useTopics } from '../../../hooks/queries/useTopics'
import { useLessonTypes } from '../../../hooks/queries/useLessonTypes'
import { useTeachers } from '../../../hooks/queries/useTeachers'
import { useClassrooms } from '../../../hooks/queries/useClassrooms'
import { AdminLayout } from '../../widgets/admin-layout'
import { extractTime, extractDate } from '../../../utils/time'

const AdminGroupLessonsPage: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>()
  const navigate = useNavigate()
  const gid = Number(groupId)

  const { data: lessons, isPending } = useLessons()
  const create = useCreateLesson()
  const update = useUpdateLesson()
  const remove = useDeleteLesson()
  const [docGenerating, setDocGenerating] = useState(false)

  const { data: topics } = useTopics()
  const { data: lessonTypes } = useLessonTypes()
  const { data: teachers } = useTeachers()
  const { data: classrooms } = useClassrooms()

  const { data: group } = useQuery({
    queryKey: queryKeys.groups.byId(gid),
    queryFn: () => Api.groups.getById(gid),
    enabled: Number.isFinite(gid),
  })

  const { data: curriculumTopics } = useQuery({
    queryKey: [...queryKeys.curriculums.all, 'topics', group?.curriculumId],
    queryFn: () => Api.curriculums.getTopics(group!.curriculumId!),
    enabled: Number.isFinite(group?.curriculumId),
  })

  const availableTopics = group?.curriculumId ? (curriculumTopics ?? []) : (topics ?? [])

  const groupLessons = lessons?.filter((l) => l.groupId === gid)

  const emptyForm = (): CreateLessonDto => ({
    groupId: gid,
    date: '',
    timeStart: '',
    timeEnd: '',
    topicId: 0,
    lessonTypeId: 0,
    teacherId: 0,
    classroomId: 0,
    sortOrder: 0,
  })

  const [modal, setModal] = useState<null | 'create' | number>(null)
  const [form, setForm] = useState<CreateLessonDto>(emptyForm())

  const openCreate = () => {
    setForm(emptyForm())
    setModal('create')
  }

  const openEdit = (l: ApiLessonFull) => {
    setForm({
      groupId: gid,
      date: extractDate(l.date),
      timeStart: extractTime(l.timeStart),
      timeEnd: extractTime(l.timeEnd),
      topicId: l.topicId,
      lessonTypeId: l.lessonTypeId,
      teacherId: l.teacherId,
      classroomId: l.classroomId,
      sortOrder: l.sortOrder,
    })
    setModal(l.id)
  }

  const save = () => {
    if (modal === 'create') {
      create.mutate(form, { onSuccess: () => setModal(null) })
    } else if (modal) {
      update.mutate({ id: modal, data: form }, { onSuccess: () => setModal(null) })
    }
  }

  const handleDownload = async () => {
    setDocGenerating(true)
    try {
      const blob = await Api.schedule.generateDocx(gid)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `schedule-group-${gid}.docx`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch {
      alert('Ошибка при генерации документа')
    } finally {
      setDocGenerating(false)
    }
  }

  const set = <K extends keyof CreateLessonDto>(key: K, value: CreateLessonDto[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  if (Number.isNaN(gid)) {
    return (
      <AdminLayout>
        <div className="text-gray-500">Некорректный ID группы</div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/groups')}
            className="rounded-lg p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Занятия группы</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleDownload}
            disabled={docGenerating}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-60"
          >
            <Download size={18} /> {docGenerating ? 'Генерация...' : 'Скачать документ'}
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary"
          >
            <Plus size={18} /> Создать занятие
          </button>
        </div>
      </div>

      {isPending ? (
        <div className="text-gray-400">Загрузка…</div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">Дата</th>
                <th className="px-5 py-3 font-medium">Время</th>
                <th className="px-5 py-3 font-medium">Тема</th>
                <th className="px-5 py-3 font-medium">Тип</th>
                <th className="px-5 py-3 font-medium">Преподаватель</th>
                <th className="px-5 py-3 font-medium">Аудитория</th>
                <th className="w-[80px] px-5 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {groupLessons?.map((l) => (
                <tr key={l.id} className="border-t border-gray-100">
                  <td className="px-5 py-3 text-gray-900">{extractDate(l.date)}</td>
                  <td className="px-5 py-3 text-gray-600">
                    {extractTime(l.timeStart)}–{extractTime(l.timeEnd)}
                  </td>
                  <td className="px-5 py-3 text-gray-900">{l.topic.name}</td>
                  <td className="px-5 py-3 text-gray-600">{l.lessonType.name}</td>
                  <td className="px-5 py-3 text-gray-600">{l.teacher.fullName}</td>
                  <td className="px-5 py-3 text-gray-600">{l.classroom.name}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(l)}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-primary"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Удалить занятие?')) remove.mutate(l.id)
                        }}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {groupLessons?.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-gray-400">
                    Нет занятий
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {modal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          onClick={() => setModal(null)}
        >
          <div
            className="w-[520px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              {modal === 'create' ? 'Создать занятие' : 'Редактировать занятие'}
            </h2>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Дата</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              />
            </div>

            <div className="mb-3 grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Время начала</label>
                <input
                  type="time"
                  value={form.timeStart}
                  onChange={(e) => set('timeStart', e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Время конца</label>
                <input
                  type="time"
                  value={form.timeEnd}
                  onChange={(e) => set('timeEnd', e.target.value)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Тема</label>
              <select
                value={form.topicId}
                onChange={(e) => set('topicId', Number(e.target.value))}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value={0}>
                  {group && !group.curriculumId
                    ? '— у группы нет учебной программы —'
                    : '— выберите —'}
                </option>
                {availableTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Вид занятия</label>
              <select
                value={form.lessonTypeId}
                onChange={(e) => set('lessonTypeId', Number(e.target.value))}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value={0}>— выберите —</option>
                {lessonTypes?.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Преподаватель</label>
              <select
                value={form.teacherId}
                onChange={(e) => set('teacherId', Number(e.target.value))}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value={0}>— выберите —</option>
                {teachers?.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.fullName}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-6 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Аудитория</label>
              <select
                value={form.classroomId}
                onChange={(e) => set('classroomId', Number(e.target.value))}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-base outline-none focus:border-primary"
              >
                <option value={0}>— выберите —</option>
                {classrooms?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={save}
                disabled={
                  !form.date ||
                  !form.timeStart ||
                  !form.timeEnd ||
                  !form.topicId ||
                  !form.lessonTypeId ||
                  !form.teacherId ||
                  !form.classroomId
                }
                className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary disabled:opacity-60"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export { AdminGroupLessonsPage }
