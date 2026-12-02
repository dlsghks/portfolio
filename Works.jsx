import { useLayoutEffect, useRef, useState } from 'react'

const projects = [
    {
        id: 'museum',
        name: '국립중앙박물관 리디자인',
        category: '공공 웹 · 반응형',
        summary: '공지 유형별로 필요한 정보를 찾을 수 있도록 메인 화면을 구성했습니다.',
        role: '공지사항 탭, 메인 배너, 반응형 레이아웃 구현',
        points: ['공지 유형마다 목록을 전환하는 탭을 구현했습니다.', '메인 배너와 공지 영역이 화면 너비에 맞게 배치되도록 구성했습니다.'],
        url: 'https://dlsghks.github.io/National-Museum-of-Korea/',
    },
    {
        id: 'wavve',
        name: 'Wavve + RetroV',
        category: 'OTT · 팀 프로젝트',
        summary: 'Wavve의 콘텐츠 탐색 화면에 레트로 콘텐츠를 즐길 수 있는 RetroV를 연결했습니다.',
        role: '6인 팀장 · React 프론트엔드 구현 및 팀 작업 통합',
        points: ['Wavve 홈과 카테고리별 메인 화면을 구현하고 RetroV를 연결했습니다.', '쇼츠 좋아요와 모바일 마이페이지 진입 시 비로그인 사용자에게 로그인 안내를 표시하도록 수정했습니다.'],
        url: 'https://ott-project-phi.vercel.app/',
    },
    {
        id: 'specialized',
        name: 'Specialized',
        category: '자전거 쇼핑 · 팀 프로젝트',
        summary: '모델부터 부품까지 고르며 자전거를 구성할 수 있는 쇼핑 경험을 개발하고 있습니다.',
        role: '3D 커스터마이징 흐름과 뷰어 인터랙션 작업',
        points: ['카테고리와 모델을 선택하고 휠·타이어·핸들바·안장으로 이어지는 단계별 선택 흐름을 구성했습니다.', '부품 단계에 진입할 때 카메라가 이동하고, 같은 단계에서 옵션을 비교할 때는 시점이 유지되도록 작업했습니다.'],
        status: '진행 중',
    },
]

export default function Works() {
    const [project, setProject] = useState(null)
    const heading = useRef(null)
    const buttons = useRef({})
    const lastProject = useRef(null)

    useLayoutEffect(() => {
        if (project) {
            heading.current.closest('.file-section').scrollTop = 0
            heading.current.focus({ preventScroll: true })
        } else if (lastProject.current) {
            buttons.current[lastProject.current]?.focus()
        }
    }, [project])

    if (project) {
        return (
            <article className="work-detail" data-project={project.id}>
                <button className="portfolio-action" type="button" onClick={() => setProject(null)}>프로젝트 목록</button>
                <p className="portfolio-label">{project.category}{project.status && ` · ${project.status}`}</p>
                <h2 ref={heading} tabIndex={-1}>{project.name}</h2>
                <p>{project.summary}</p>
                <h3>내 역할</h3>
                <p>{project.role}</p>
                <h3>주요 작업</h3>
                <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
                {project.url && <a className="portfolio-action" href={project.url} target="_blank" rel="noreferrer">실제 사이트 보기</a>}
            </article>
        )
    }

    return (
        <>
            <h2 className="works-title">Works</h2>
            <div className="work-grid">
                {projects.map(item => (
                    <article className="work-card" data-project={item.id} key={item.id}>
                        <p className="portfolio-label">{item.category}</p>
                        {item.status && <span className="work-status">{item.status}</span>}
                        <h3>{item.name}</h3>
                        <p>{item.summary}</p>
                        <p className="work-role">{item.role}</p>
                        <button className="portfolio-action" type="button" aria-label={`${item.name} 상세 보기`} ref={node => { buttons.current[item.id] = node }} onClick={() => {
                            lastProject.current = item.id
                            setProject(item)
                        }}>상세 보기</button>
                    </article>
                ))}
            </div>
        </>
    )
}
