import { useRef, useState } from 'react'
import wavve from './images/projects/wavve.webp'
import museum from './images/projects/museum.webp'
import { specializedPageScreens, workScreens } from './workScreens'

export const projects = [
    {
        id: 'wavve',
        name: 'Wavve + RetroV',
        category: 'OTT 리디자인',
        headline: '보고 싶은 콘텐츠를 찾고, 바로 시청하기',
        description: '홈과 장르 화면에서 콘텐츠를 찾고, 라이브에서는 방송 정보를 확인한 뒤 시청으로 이어지는 흐름을 다듬었습니다.',
        role: '6인 팀장 · React 프론트엔드',
        image: wavve,
        imageAlt: '상단 메뉴와 추천 배너가 보이는 웨이브 프로젝트 홈',
        url: 'https://ott-project-phi.vercel.app/',
        points: [
            ['콘텐츠 탐색 흐름', '홈에서 추천 콘텐츠를 둘러보거나 상단 메뉴에서 원하는 장르로 바로 이동할 수 있도록 구성했습니다. 장르 화면에서는 추천 배너와 세부 카테고리를 먼저 보여줘 볼거리를 정한 뒤 탐색 범위를 좁힐 수 있게 했습니다.'],
            ['라이브 확인에서 시청까지', '라이브 히어로에서 채널과 방송 정보를 확인한 뒤 시청하기로 바로 이어지도록 구성했습니다. 방송 진행 바는 실제 방송 진행 시간에 따라 채워지도록 조정했고, 시청하기 버튼에 호버 상태를 적용해 클릭할 수 있는 위치를 분명하게 했습니다.'],
        ],
    },
    {
        id: 'museum',
        name: '국립중앙박물관',
        category: '공공 웹 리디자인',
        headline: '관람 정보와 공지를 한눈에',
        description: '메인 배너와 공지사항 영역을 구현했습니다. 공지 유형을 선택하면 메인 화면에서 해당 목록을 바로 볼 수 있습니다.',
        role: '메인 배너 · 공지 탭 · 소장품 페이지 · 반응형 구현',
        image: museum,
        imageAlt: '박물관 메뉴와 관람 정보가 보이는 국립중앙박물관 프로젝트 홈',
        url: 'https://dlsghks.github.io/National-Museum-of-Korea/',
        points: [
            ['유형별 공지 탐색', '알림·소식·고시/공고·채용정보·보도자료를 탭으로 나누고, 선택한 유형에 따라 목록이 바뀌도록 구현했습니다.'],
            ['소장품 · 국보·보물', '소장품 메뉴의 국보·보물 페이지를 제작했습니다. 검색 입력창과 조건 선택 영역을 유물 카드 목록과 함께 배치하고, 모바일에서는 필터를 별도로 열 수 있게 구성했습니다.', 'https://dlsghks.github.io/National-Museum-of-Korea/sub-relic.html'],
            ['반응형 레이아웃', '모바일에서는 알립니다의 공지 탭과 목록을 세로로 배치하고, 국보·보물의 유물 카드를 두 열로 정리했습니다.'],
        ],
    },
    {
        id: 'specialized',
        name: 'Specialized',
        image: specializedPageScreens.main[0].src,
        imageAlt: '자전거와 3D 커스터마이징 안내가 보이는 Specialized 메인 화면',
        imageWidth: 1600,
        imageHeight: 1000,
        category: '자전거 쇼핑 · 진행 중',
        headline: '부품을 고르며 완성하는 자전거',
        description: '자전거 모델과 사이즈부터 휠·타이어·핸들바·안장까지 단계별로 선택하는 3D 커스터마이징을 개발하고 있습니다.',
        role: '4인 팀장 · 프론트엔드 개발 및 검수',
        contribution: '팀원들과 역할을 나눠 프로젝트를 진행했습니다. 저는 프론트엔드 개발을 주도하고, 팀 작업을 통합한 뒤 화면 간 이동과 주요 기능의 동작을 검수했습니다.',
        selection: '이 페이지에는 팀이 개발한 기능 가운데 프로젝트의 핵심이거나 제가 직접 크게 기여한 작업을 추려 담았습니다.',
        pageWork: [
            {
                id: 'main',
                title: '메인 페이지',
                description: '메인 히어로, FIND YOUR RIDE, 라이더 커뮤니티의 화면 구성과 전환을 다듬었습니다. 각 섹션에서 추천이나 커뮤니티로 이동한 뒤 뒤로 갔을 때의 스크롤 동작도 점검했습니다.',
            },
            {
                id: 'products',
                title: '상품 목록 · 상세 · 구매',
                description: '자전거와 장비 목록의 상품 이미지와 색상별 미리보기를 정리하고, 상품 상세에서 사이즈와 컬러를 선택해 장바구니와 결제로 이어지는 흐름을 구현하고 검수했습니다.',
            },
            {
                id: 'community',
                title: '라이더 커뮤니티 · 매장 예약',
                description: '스토리·가이드, 선수, 후기의 목록과 상세 화면을 연결했습니다. 매장 찾기에서는 지점 선택부터 날짜·시간 선택, 연락처 입력, 예약 완료까지의 흐름을 구성했습니다.',
            },
        ],
        points: [
            ['단계별 옵션 선택', '카테고리와 모델을 고른 뒤 사이즈, 컬러, 부품, 추천 장비를 순서대로 선택하는 흐름을 구성했습니다.'],
            ['카메라 시점 유지', '부품 선택 단계에 들어가면 해당 부품으로 카메라가 이동하고, 같은 단계에서 다른 옵션을 선택할 때는 시점이 유지되도록 구현했습니다.'],
            ['측면 보기 전환', '측면 보기를 해제하면 전환 직전의 카메라 시점으로 돌아가 부품 비교를 이어갈 수 있도록 작업했습니다.'],
        ],
    },
]

function ProjectVisual({ project, eager }) {
    return (
        <figure className={`project-visual visual-${project.id}`}>
            {project.image ? (
                <img src={project.image} alt={project.imageAlt} loading={eager ? 'eager' : 'lazy'} width={project.imageWidth ?? 1280} height={project.imageHeight ?? 879} />
            ) : (
                <div className="flow-preview">
                    <p className="eyebrow">3D 커스터마이징 · 선택 흐름</p>
                    <ol>
                        <li>카테고리 · 모델</li>
                        <li>사이즈 · 컬러</li>
                        <li>휠 · 타이어 · 핸들바 · 안장</li>
                        <li>추천 장비 · 구성 완료</li>
                    </ol>
                </div>
            )}
        </figure>
    )
}

export function WorkList() {
    return (
        <section className="editorial-section portfolio-works" id="works" tabIndex={-1}>
            <h2 data-reveal="works-heading">Selected works</h2>
            {projects.map((project, index) => (
                <article className="project-row" key={project.id} data-reveal={`row-${project.id}`}>
                    <a className="visual-link" href={`#work/${project.id}`} aria-label={`${project.name} 상세 보기`} tabIndex={-1}>
                        <ProjectVisual project={project} eager={index === 0} />
                    </a>
                    <div className="project-copy">
                        <p className="eyebrow">{project.category}</p>
                        <h3><a href={`#work/${project.id}`}>{project.name}</a></h3>
                        <p className="project-headline">{project.headline}</p>
                        <p>{project.description}</p>
                        <p className="project-role">{project.role}</p>
                        <a className="text-link" href={`#work/${project.id}`} aria-label={`${project.name} 프로젝트 상세`}>프로젝트 상세</a>
                    </div>
                </article>
            ))}
        </section>
    )
}

function CustomizationSlides({ children }) {
    const track = useRef(null)
    const drag = useRef(null)
    const [active, setActive] = useState(0)

    function moveTo(index) {
        track.current.scrollTo({
            left: index * track.current.clientWidth,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        })
    }

    function startDrag(event) {
        if (event.pointerType !== 'mouse' || event.button !== 0) return

        drag.current = { x: event.clientX, index: active, left: event.currentTarget.scrollLeft, moved: false }
    }

    function updateDrag(event) {
        const gesture = drag.current
        if (!gesture || !event.buttons) return

        const distance = event.clientX - gesture.x
        if (!gesture.moved && Math.abs(distance) < 8) return

        const element = event.currentTarget
        if (!gesture.moved) {
            gesture.moved = true
            element.setPointerCapture(event.pointerId)
            element.classList.add('is-dragging')
        }
        element.scrollLeft = gesture.left - distance
    }

    function finishDrag(event) {
        const gesture = drag.current
        drag.current = null
        if (!gesture?.moved) return

        event.currentTarget.classList.remove('is-dragging')
        const distance = event.clientX - gesture.x
        const step = event.type === 'pointerup' && Math.abs(distance) >= 40 ? -Math.sign(distance) : 0
        moveTo(Math.max(0, Math.min(children.length - 1, gesture.index + step)))
    }

    return (
        <section className="customization-work" aria-labelledby="customization-heading" data-reveal="detail-specialized">
            <div className="customization-heading">
                <h3 id="customization-heading">3D 커스터마이징</h3>
                <div className="customization-controls">
                    <button type="button" onClick={() => moveTo(active - 1)} disabled={active === 0}>이전</button>
                    <span aria-live="polite">{active + 1} / {children.length}</span>
                    <button type="button" onClick={() => moveTo(active + 1)} disabled={active === children.length - 1}>다음</button>
                </div>
            </div>
            <div className="customization-track" ref={track} tabIndex={0} role="group" aria-label="3D 커스터마이징 작업 슬라이드"
                onPointerDown={startDrag}
                onPointerMove={updateDrag}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                onPointerLeave={() => { if (!drag.current?.moved) drag.current = null }}
                onDragStart={event => event.preventDefault()}
                onScroll={({ currentTarget }) => {
                    if (!drag.current?.moved) setActive(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))
                }}>
                {children}
            </div>
        </section>
    )
}

function WorkScreens({ screens, eager = false }) {
    return (
        <div className={screens.every(screen => screen.compact) ? "case-work-screens case-work-screens-paired" : "case-work-screens"}>
            {screens.map(({ src, caption, width, height, compact }) => (
                <figure key={src} className={compact ? "case-screen-compact" : undefined}>
                    <a href={src} target="_blank" rel="noreferrer" aria-label={`${caption} 크게 보기 (새 탭)`}>
                        <img src={src} alt={caption} loading={eager ? "eager" : "lazy"} width={width} height={height} />
                    </a>
                    <figcaption>{caption}</figcaption>
                </figure>
            ))}
        </div>
    )
}

export function CaseStudy({ project }) {
    const isCustomization = project.id === 'specialized'
    const PointHeading = isCustomization ? 'h4' : 'h3'
    const slides = project.points.map(([title, description, url], index) => {
        const screens = workScreens[project.id][index] ?? []

        return (
            <section className="case-work" key={title} data-reveal={isCustomization ? undefined : `detail-${project.id}-${title}`}>
                <div className="case-work-copy">
                    <PointHeading>{title}</PointHeading>
                    <p>{description}</p>
                    {url && <a className="text-link" href={url} target="_blank" rel="noreferrer">작업 페이지 보기</a>}
                </div>
                {screens.length > 0 && <WorkScreens screens={screens} eager={isCustomization} />}
            </section>
        )
    })

    return (
        <article className="case-study">
            <a className="text-link" href="#works">전체 프로젝트</a>
            <header className="case-heading">
                <p className="eyebrow">{project.category}</p>
                <h1 id="case-title" tabIndex={-1}>{project.name}</h1>
                <p className="project-headline">{project.headline}</p>
                <p>{project.description}</p>
                <p className="project-role">내 역할 · {project.role}</p>
                {project.contribution && <p>{project.contribution}</p>}
                {project.selection && <p>{project.selection}</p>}
                {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">실제 사이트 보기</a>}
            </header>
            <ProjectVisual project={project} eager />
            <section className="editorial-section case-details">
                <h2>주요 작업</h2>
                <div className="case-work-list">
                    {isCustomization ? <CustomizationSlides>{slides}</CustomizationSlides> : slides}
                    {project.pageWork?.map(({ id, title, description }) => (
                        <section className="case-work case-work-summary" key={title} data-reveal={`detail-${project.id}-${title}`}>
                            <div className="case-work-copy">
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                            <WorkScreens screens={specializedPageScreens[id]} />
                        </section>
                    ))}
                </div>
            </section>
        </article>
    )
}
