import { useEffect, useRef, useState } from 'react'
import Profile from './Profile'
import { CaseStudy, WorkList, projects } from './Works'
import './react.css'

const email = 'dlsghks11511@gmail.com'
const links = [['about', 'About'], ['works', 'Works'], ['contact', 'Contact']]

function route() {
    return window.location.hash.slice(1)
}

export default function App() {
    const [path, setPath] = useState(route)
    const [activeSection, setActiveSection] = useState('')
    const [copyMessage, setCopyMessage] = useState('')
    const menuTarget = useRef(null)
    const previous = useRef(path)
    const mainContent = useRef(null)
    const project = projects.find(item => path === `work/${item.id}`)

    function scrollToSection(id, animate) {
        const target = document.getElementById(id)
        const smooth = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
    }

    function navigateMenu(event, id) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        if (route() !== id) window.history.pushState(null, '', '#' + id)
        if (path === id) {
            scrollToSection(id, true)
            return
        }
        menuTarget.current = id
        setPath(id)
    }

    useEffect(() => {
        const navigate = () => setPath(route())
        window.addEventListener('hashchange', navigate)
        return () => window.removeEventListener('hashchange', navigate)
    }, [])

    useEffect(() => {
        const lastPath = previous.current
        previous.current = path
        document.title = project ? `${project.name} | 신인환` : '신인환 | 서비스·게임 기획 포트폴리오'
        if (project) {
            window.scrollTo(0, 0)
            document.getElementById('case-title')?.focus({ preventScroll: true })
        } else if (path) {
            scrollToSection(path, menuTarget.current === path)
            menuTarget.current = null
            if (lastPath.startsWith('work/')) document.getElementById(path)?.focus({ preventScroll: true })
        } else {
            window.scrollTo(0, 0)
        }
    }, [path, project])

    useEffect(() => {
        const sections = mainContent.current.querySelectorAll('[data-reveal]')
        const targets = links.map(([id]) => document.getElementById(id)).filter(Boolean)
        let frame = 0

        function updateSections() {
            frame = 0
            const viewportBottom = window.scrollY + window.innerHeight

            const marker = Math.max(90, window.innerHeight * 0.3)
            const atBottom = window.scrollY > 0 && viewportBottom >= document.documentElement.scrollHeight - 2
            let current = project ? 'works' : ''
            for (const target of targets) {
                const { top, height } = target.getBoundingClientRect()
                // A short footer may never reach the usual section marker.
                const threshold = target.id === 'contact'
                    ? Math.max(marker, window.innerHeight - height * 0.75)
                    : marker
                if (top <= threshold) current = target.id
            }
            setActiveSection(atBottom ? 'contact' : current)

            for (const section of sections) {
                // Read layout offsets so the animation cannot move its own trigger.
                let top = 0
                for (let element = section; element; element = element.offsetParent) {
                    top += element.offsetTop
                }

                const hidden = section.classList.contains('reveal-pending')
                const edge = viewportBottom - (hidden ? 96 : 64)
                section.classList.toggle('reveal-pending', top >= edge)
            }
        }

        function scheduleUpdate() {
            if (!frame) frame = window.requestAnimationFrame(updateSections)
        }

        for (const section of sections) section.classList.add('reveal-pending')
        // Give the browser a frame to paint the starting positions before revealing.
        frame = window.requestAnimationFrame(scheduleInitialUpdate)
        function scheduleInitialUpdate() {
            frame = window.requestAnimationFrame(updateSections)
        }
        window.addEventListener('scroll', scheduleUpdate, { passive: true })
        window.addEventListener('resize', scheduleUpdate)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', scheduleUpdate)
            window.removeEventListener('resize', scheduleUpdate)
            for (const section of sections) section.classList.remove('reveal-pending')
        }
    }, [project])

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email)
            setCopyMessage('이메일 주소를 복사했어요.')
        } catch {
            setCopyMessage('자동 복사가 안 됐어요. 표시된 주소를 직접 복사해 주세요.')
        }
    }

    return (
        <>
            <a className="skip-link" href="#main-content" onClick={event => {
                event.preventDefault()
                const main = document.getElementById('main-content')
                main.focus({ preventScroll: true })
                main.scrollIntoView()
            }}>본문으로 이동</a>
            <header className="site-header">
                <div className="shell header-layout">
                    <a className="wordmark" href="#">신인환<span>.</span></a>
                    <nav aria-label="포트폴리오">
                        {links.map(([id, label]) => <a key={id} onClick={event => navigateMenu(event, id)} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}
                    </nav>
                </div>
            </header>
            <main className="shell" id="main-content" ref={mainContent} tabIndex={-1}>
                {project ? <CaseStudy project={project} /> : (
                    <>
                        <section className="hero" data-reveal="hero">
                            <p className="eyebrow">서비스·게임 기획 / UI·UX 디자인 / 프론트엔드</p>
                            <h1>직접 디자인하고 구현하는<br /> 기획자 신인환입니다.</h1>
                            <p className="hero-description">넥슨에서 메이플스토리2의 성장 시스템과 이벤트, 유료 상품을 기획했습니다. 6개월간 웹사이트 세 곳을 리뉴얼하며 Figma로 화면을 디자인하고 코드로 구현했습니다. 그중 두 프로젝트에서는 팀장을 맡아 팀원들의 작업을 통합하고 배포 전 주요 기능을 점검했습니다.</p>
                            <div className="project-actions">
                                <a className="text-link" href="#work/specialized">스페셜라이즈드 기획 사례</a>
                                <a className="text-link" href="#works">전체 프로젝트</a>
                            </div>
                        </section>
                        <Profile />
                        <WorkList />
                    </>
                )}
                <footer id="contact" tabIndex={-1} className="contact" data-reveal="contact">
                    <div>
                        <h2>Contact</h2>
                        <p><strong>기획과 UI/UX 디자인, 개발 경험</strong>과 프로젝트에서 맡은 역할에 대해 궁금한 점이 있다면 이메일로 연락 주세요. GitHub에서 프로젝트 코드와 작업 기록도 보실 수 있습니다.</p>
                        <p>{email}</p>
                        <p className="contact-status" role="status">{copyMessage}</p>
                    </div>
                    <div className="contact-actions">
                        <button type="button" className="contact-primary" onClick={copyEmail}>이메일 복사</button>
                        <a href="https://github.com/dlsghks/OTT_Project" target="_blank" rel="noreferrer">Wavve + RetroV GitHub</a>
                        <a href="https://github.com/dlsghks/National-Museum-of-Korea" target="_blank" rel="noreferrer">국립중앙박물관 GitHub</a>
                        <a href="https://github.com/dlsghks/Specialized_Project" target="_blank" rel="noreferrer">Specialized GitHub</a>
                    </div>
                </footer>
            </main>
        </>
    )
}
