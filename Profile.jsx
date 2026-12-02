export default function Profile() {
    return (
        <section className="about editorial-section" id="about" tabIndex={-1}>
            <h2>About</h2>
            <div className="about-copy">
                <h3>기획에서 구현까지</h3>
                <p>넥슨에서 메이플스토리2의 리드 스킬 시스템을 기획하고 라이브 적용까지 담당했습니다. 이벤트와 유료 아이템도 기획하며, 플레이어가 시스템을 어떤 순서로 이해하고 사용하는지 고민했습니다.</p>
                <p>웹 프로젝트에서는 그 경험을 콘텐츠 탐색, 공지 목록 전환, 제품 옵션 선택처럼 사용자가 직접 거치는 흐름에 적용하고 있습니다. Figma로 화면 구조를 정리하고 React로 화면과 인터랙션을 구현합니다.</p>
                <dl className="career">
                    <div><dt>2022.03–2023.05</dt><dd>넥슨코리아 · 게임기획</dd></div>
                    <div><dt>2026.06–현재</dt><dd>UI/UX · 프론트엔드 프로젝트</dd></div>
                </dl>
            </div>
        </section>
    )
}
