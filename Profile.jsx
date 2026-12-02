const skills = [
    ['기획', '시스템·콘텐츠 기획, 사용자 흐름'],
    ['UI/UX', 'Figma, 와이어프레임, 반응형 레이아웃'],
    ['프론트엔드', 'React, JavaScript, TypeScript'],
]

export default function Profile({ onViewWorks }) {
    return (
        <div className="about-layout">
            <div className="about-intro">
                <p className="portfolio-label">UI/UX &amp; FRONT-END</p>
                <h1>신인환</h1>
                <p className="about-lead">사용자가 다음 행동을 쉽게 찾을 수 있는 화면을 고민하고 구현합니다.</p>
                <p>넥슨에서 게임 시스템과 콘텐츠를 기획했고, 현재는 그 경험을 웹으로 확장하고 있습니다. 화면 구조와 인터랙션을 설계하고, React로 구현해 실제 동작까지 확인합니다.</p>
                <button className="portfolio-action" type="button" onClick={onViewWorks}>프로젝트 보기</button>
            </div>
            <div className="about-background">
                <section>
                    <h2>경력</h2>
                    <div className="career-entry">
                        <p className="portfolio-label">2022.03 – 2023.05</p>
                        <h3>넥슨코리아 · 게임기획</h3>
                        <p>메이플스토리2 리드 스킬 시스템을 기획부터 라이브 적용까지 담당하고, 이벤트와 유료 아이템을 기획했습니다.</p>
                    </div>
                    <div className="career-entry">
                        <p className="portfolio-label">2026.06 – 현재</p>
                        <h3>UI/UX · 프론트엔드 프로젝트</h3>
                        <p>국립중앙박물관 반응형 웹과 Wavve + RetroV를 구현했고, 스페셜라이즈드 팀 프로젝트를 진행하고 있습니다.</p>
                    </div>
                </section>
                <section>
                    <h2>작업 역량</h2>
                    <dl className="about-skills">
                        {skills.map(([label, description]) => (
                            <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
                        ))}
                    </dl>
                </section>
            </div>
        </div>
    )
}
