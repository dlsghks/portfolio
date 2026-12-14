export default function Profile() {
    return (
        <section className="about editorial-section" id="about" tabIndex={-1}>
            <h2 data-reveal="about-heading">About</h2>
            <div className="about-copy">
                <div className="about-practices">
                    <section data-reveal="about-planning">
                        <h3>기획 · 플레이 흐름을 시스템으로 설계</h3>
                        <p>넥슨에서 메이플스토리2의 <strong>리드 스킬 시스템</strong>을 기획했습니다. 직업마다 스킬을 사용하는 상황을 고려해 효과와 밸런스를 설계하고, 보스 전투에서 스킬이 의도대로 작동하는지 점검했습니다. 테스트 내용을 반영해 <strong>기획부터 라이브 적용까지</strong> 담당했습니다.</p>
                    </section>
                    <section data-reveal="about-collaboration">
                        <h3>협업 · 팀의 작업을 하나의 서비스로 연결</h3>
                        <p>Wavve + RetroV에서 <strong>6인 팀장</strong>을 맡아 홈과 카테고리별 메인 화면을 구현하고, 팀원별 작업을 통합했습니다. 화면을 합친 뒤에는 홈에서 장르별 콘텐츠를 찾고 라이브 방송을 확인해 시청하기까지의 흐름을 점검했습니다. Specialized에서는 <strong>4인 팀장</strong>으로 팀원들의 코드를 통합하고, 상품 선택부터 주문과 시승 예약까지 직접 검수한 뒤 배포했습니다.</p>
                    </section>
                    <section data-reveal="about-implementation">
                        <h3>구현 · 선택하는 순간의 화면 동작까지 설계</h3>
                        <p>Specialized에서 <strong>단계별 부품 선택과 3D 뷰어</strong>를 연결했습니다. 새 단계에 들어가면 카메라가 해당 부품을 보여주고, 같은 단계에서 다른 옵션을 고를 때는 <strong>카메라 시점을 유지</strong>해 같은 각도에서 부품을 비교할 수 있도록 구현했습니다.</p>
                    </section>
                    <section data-reveal="about-ai">
                        <h3>AI 활용 · 아이디어를 정리하고 구현을 검증</h3>
                        <p>ChatGPT로 기획안을 구조화하고, 화면 구성과 코드 초안을 만들거나 오류 원인 후보를 좁혔습니다. 제안받은 내용은 <strong>프로젝트 요구사항에 맞게 직접 수정</strong>하고, 적용한 결과는 <strong>실제 화면과 사용자 흐름에서 검수</strong>했습니다.</p>
                    </section>
                </div>
                <dl className="career" data-reveal="career">
                    <div><dt>2022.03–2023.05</dt><dd>넥슨코리아 · 게임기획</dd></div>
                    <div><dt>2026.06–현재</dt><dd>UI/UX · 프론트엔드 프로젝트</dd></div>
                </dl>
            </div>
        </section>
    )
}
