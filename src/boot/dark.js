import { defineBoot } from '#q-app/wrappers'
import { Dark } from 'quasar'

// 저장된 다크모드 선택을 복원. 없으면 시스템 설정('auto')을 따른다.
export default defineBoot(() => {
  try {
    const saved = localStorage.getItem('from104-dark')
    if (saved === '1') Dark.set(true)
    else if (saved === '0') Dark.set(false)
    else Dark.set('auto')
  } catch (e) {
    Dark.set('auto')
  }
})
