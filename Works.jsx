import { useRef, useState } from 'react'
import wavve from './images/projects/wavve.webp'
import museum from './images/projects/museum.webp'
import { specializedPageScreens, workScreens } from './workScreens'

export const projects = [
    {
        id: 'specialized',
        document: { file: 'specialized.pdf', label: '기획서 보기' },
        name: 'Specialized',
        image: specializedPageScreens.main[0].src,
        imageAlt: '자전거와 3D 커스터마이징 안내가 보이는 Specialized 메인 화면',
        imageWidth: 1600,
        imageHeight: 1000,
        category: '자전거 쇼핑몰 리디자인',
        url: 'https://specialized-project-ten.vercel.app/',
        headline: '내게 맞는 자전거를 찾고 3D로 조립하기',
        description: '자전거 선택이 낯선 고객은 AI 추천으로 모델을 찾고, 원하는 부품이 있는 고객은 대표 모델 3종에서 휠과 타이어를 3D로 비교할 수 있도록 설계한 공식몰 리뉴얼 팀 프로젝트입니다.',
        role: '4인 팀장 · 구매 및 예약 기획 · 프론트엔드 개발 · 배포',
        contribution: 'React와 TypeScript로 구매·예약 화면을 구현하고 Three.js로 부품 선택에 따른 카메라 동작을 조정했습니다. 팀원들의 작업을 GitHub에서 병합한 뒤 회원과 비회원 각각의 주문·예약 과정을 점검하고 Vercel에 배포했습니다.',
        pageWork: [
            {
                id: 'main',
                title: '메인 페이지',
                description: '메인 배너의 문구를 읽거나 버튼을 고르는 도중 화면이 넘어가지 않도록, 마우스를 올리면 자동 전환과 진행 표시줄이 함께 멈추게 했습니다.',
            },
            {
                id: 'products',
                title: '상품 목록 · 상세 · 구매',
                description: '상품 상세에서 사이즈와 색상을 고른 뒤 바로 구매하거나 장바구니에 담을 수 있습니다. 로그인하지 않은 사용자에게는 구매 시점에 회원 구매와 비회원 주문을 함께 안내하고, 비회원도 주문 번호로 내역을 확인할 수 있게 했습니다.',
            },
            { id: 'customization' },
            {
                id: 'community',
                title: '라이더 커뮤니티 · 매장 예약',
                description: 'AI 추천에서 시승 예약으로 넘어가면 추천 모델을 다시 고를 필요 없이 매장 선택부터 시작합니다. 매장 체험 후기를 보고 예약할 때는 해당 지점을 미리 선택해 두었습니다.',
            },
        ],
        points: [
            ['단계별 옵션 선택', '카테고리와 모델을 먼저 정한 뒤 사이즈와 컬러, 부품, 추천 장비로 이어지도록 구성했습니다. 각 단계에서는 현재 결정해야 할 옵션에 집중할 수 있습니다.'],
            ['카메라 시점 유지', '단계에 처음 들어갈 때는 어떤 부품을 고르는지 알 수 있도록 카메라를 이동시켰습니다. 같은 단계에서 타이어처럼 여러 옵션을 비교할 때는 카메라를 고정해 시점을 다시 맞추는 수고를 줄였습니다.'],
            ['측면 보기 전환', '측면 보기에서 자전거 전체 구성을 확인한 뒤 버튼을 다시 누르면, 전환 직전에 보던 각도와 거리로 돌아오도록 구현했습니다. 전체 모습을 확인한 뒤에도 같은 자리에서 부품 비교를 이어갈 수 있습니다.'],
        ],
    },
    {
        id: 'wavve',
        document: { file: 'wavve.pdf', label: '발표 자료 보기' },
        name: 'Wavve + RetroV',
        category: 'OTT 리디자인',
        headline: '콘텐츠 탐색에서 라이브 시청까지',
        description: '추천 콘텐츠를 둘러보는 사용자, 원하는 장르가 있는 사용자, 지금 방송 중인 프로그램을 찾는 사용자에게 각각 다음 행동이 보이도록 화면을 구성했습니다.',
        role: '6인 팀장 · 메인 및 장르별 화면 구현 · 공통 컴포넌트 제작 · 팀 작업 통합',
        contribution: '홈 화면을 추천 배너, 시청 중인 콘텐츠, 오늘의 TOP 랭킹, 요일별 콘텐츠로 나누어 구현했습니다. 팀원들의 작업을 통합한 뒤 홈에서 장르별 추천작을 찾거나 라이브 방송을 시청하는 과정을 점검했습니다.',
        image: wavve,
        imageAlt: '상단 메뉴와 추천 배너가 보이는 웨이브 프로젝트 홈',
        url: 'https://ott-project-phi.vercel.app/',
        points: [
            ['메인 화면에서 작품과 컬렉션을 한눈에', '기존 홈에서는 작은 포스터가 촘촘히 붙어 있고 컬렉션 버튼도 눈에 잘 띄지 않았습니다. 작품 카드를 키우고 간격을 조정한 뒤, 추천 배너 아래에는 방송사와 주제별 컬렉션을 로고 버튼으로 배치했습니다. 마우스를 올리면 강조색으로 선택할 수 있는 버튼을 표시했습니다.'],
            ['일반 목록과 TOP 랭킹에 같은 카드 사용', '작품 카드(ContentCard), 섹션 제목(SectionTitle), 좌우 이동 버튼(SliderArrow)을 공통 컴포넌트로 만들었습니다. 일반 목록에는 작품 정보만 전달하고, 오늘의 TOP 랭킹에는 순위도 함께 전달해 같은 카드 위에 순위 숫자를 표시했습니다.'],
            ['장르 메뉴를 열지 않고 바로 탐색', '드라마 화면 상단에 대표 추천작을 크게 보여주고, 그 아래에 세부 장르를 가로로 배치했습니다. 드롭다운을 열어 항목을 하나씩 찾던 과정을 줄이고 선택한 장르는 색으로 구분했습니다.'],
            ['지금 방송 중인 프로그램을 확인하고 시청', '채널과 프로그램 정보, 방송 진행 바, 시청 버튼을 한 화면에 배치했습니다. 진행 바는 방송 시간에 맞춰 채워져, 프로그램이 어디까지 진행됐는지 확인하고 같은 화면에서 시청을 시작할 수 있습니다.'],
        ],
    },
    {
        id: 'museum',
        name: '국립중앙박물관',
        category: '공공 웹 리디자인',
        headline: '공지와 소장품을 찾는 경로 개선',
        description: '홈에서 필요한 유형의 공지를 확인하고, 소장품 페이지에서는 검색어와 조건으로 유물 목록을 좁힐 수 있게 구성했습니다.',
        role: '메인 배너 · 공지 탭 · 소장품 페이지 · 반응형 구현',
        image: museum,
        imageAlt: '박물관 메뉴와 관람 정보가 보이는 국립중앙박물관 프로젝트 홈',
        url: 'https://dlsghks.github.io/National-Museum-of-Korea/',
        points: [
            ['유형별 공지 탐색', '채용정보와 보도자료처럼 방문 목적이 다른 공지를 홈에서 바로 골라 볼 수 있도록 유형을 탭으로 나눴습니다. 탭을 바꾸면 같은 영역에서 해당 목록을 확인할 수 있습니다.'],
            ['소장품 · 국보·보물', '국보·보물 페이지에서 유물 이름을 아는 경우 검색어를 입력하고, 목록을 둘러보는 경우 조건을 골라 범위를 좁힐 수 있도록 검색창과 필터를 배치했습니다. 모바일에서는 목록을 먼저 보고 필요할 때 필터를 열 수 있게 구성했습니다.', 'https://dlsghks.github.io/National-Museum-of-Korea/sub-relic.html'],
            ['작은 화면에서 목록을 이어서 탐색', '모바일 공지 영역은 유형 선택과 목록을 위아래로 배치해 읽는 순서를 정리했습니다. 유물 카드는 두 열로 배치해 한 화면에서 여러 소장품을 둘러볼 수 있게 했습니다.'],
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

function ProjectDocument({ project }) {
    if (!project.document) return null
    const { file, label } = project.document
    return (
        <a className="text-link" href={import.meta.env.BASE_URL + 'docs/' + file} target="_blank" rel="noreferrer"
            aria-label={`${project.name} ${label} (PDF, 새 탭)`}>
            {label} (PDF)
        </a>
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
                        <div className="project-actions">
                            <a className="text-link" href={`#work/${project.id}`} aria-label={`${project.name} 프로젝트 상세`}>프로젝트 상세</a>
                            {project.url && (
                                <a className="text-link" style={{ textDecoration: 'none' }} href={project.url} target="_blank" rel="noreferrer" aria-label={`${project.name} 실제 사이트 보기 (새 탭)`}>
                                    <span style={{ textDecoration: 'underline' }}>실제 사이트 보기</span><span aria-hidden="true">↗</span>
                                </a>
                            )}
                            <ProjectDocument project={project} />
                        </div>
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
                <div className="project-actions">
                    {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">실제 사이트 보기</a>}
                    <ProjectDocument project={project} />
                </div>
            </header>
            {isCustomization && (
                <section className="booking-policy editorial-section">
                    <p className="eyebrow">시승 예약 · 진입 경로별 설계</p>
                    <h2>이미 고른 모델이나 매장을 다시 묻지 않도록</h2>
                    <p>기본 예약 순서는 모델, 매장, 날짜입니다. 추천 결과나 매장 후기에서 예약을 시작한 경우에는 앞서 선택한 정보를 예약 화면으로 넘기도록 했습니다.</p>
                    <table>
                        <thead><tr><th scope="col">진입 경로</th><th scope="col">유지할 정보</th><th scope="col">예약 화면 동작</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">일반 예약</th><td>없음</td><td>모델 선택부터 시작</td></tr>
                            <tr><th scope="row">AI 추천</th><td>추천 모델</td><td>모델 선택을 건너뛰고 매장부터 선택</td></tr>
                            <tr><th scope="row">매장 체험 후기</th><td>후기에 나온 매장</td><td>매장 선택 화면에서 해당 지점을 미리 선택</td></tr>
                        </tbody>
                    </table>
                </section>
            )}
            <ProjectVisual project={project} eager />
            <section className="editorial-section case-details">
                <h2>사용자 흐름과 설계 결정</h2>
                <div className="case-work-list">
                    {isCustomization ? project.pageWork.map(({ id, title, description }) => id === 'customization' ? (
                        <CustomizationSlides key={id}>{slides}</CustomizationSlides>
                    ) : (
                        <section className="case-work case-work-summary" key={title} data-reveal={`detail-${project.id}-${title}`}>
                            <div className="case-work-copy">
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                            <WorkScreens screens={specializedPageScreens[id]} />
                        </section>
                    )) : slides}
                </div>
            </section>
        </article>
    )
}
