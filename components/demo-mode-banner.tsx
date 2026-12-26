'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useDemoMode } from '@/lib/demo-mode'
import { useI18n } from '@/lib/i18n'
import { Sparkles, X } from 'lucide-react'

// 데모 모드가 켜져 있는 동안 모든 페이지 맨 위에 놓이는 띠 + 종료 버튼.
// 떠 있지 않고 자리를 차지해, 각 페이지 헤더의 제목과 언어 버튼을 가리지 않는다.
// 이 버튼을 눌러야만 데모 모드가 끝나고 홈(일반 사용자)으로 돌아간다.
export function DemoModeBanner() {
  const { isDemoMode, exitDemoMode } = useDemoMode()
  const { t } = useI18n()
  const router = useRouter()

  if (!isDemoMode) return null

  const handleExit = () => {
    exitDemoMode()
    router.push('/')
  }

  return (
    <div className="flex items-center justify-between px-3 py-1.5 bg-primary text-primary-foreground">
      <Link
        href="/demo"
        className="flex items-center gap-1.5 pl-1.5 pr-2 py-0.5 rounded-full hover:bg-primary-foreground/20 transition-colors"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span className="text-badge font-medium whitespace-nowrap">{t('demo.active')}</span>
      </Link>
      <button
        onClick={handleExit}
        className="flex items-center gap-1 ml-1 pl-2 pr-2.5 py-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 transition-colors"
      >
        <X className="w-3 h-3" />
        <span className="text-badge font-medium whitespace-nowrap">{t('demo.exit')}</span>
      </button>
    </div>
  )
}
