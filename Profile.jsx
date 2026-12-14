export default function Profile() {
    return (
        <section className="about editorial-section" id="about" tabIndex={-1}>
            <h2 data-reveal="about-heading">About</h2>
            <div className="about-copy">
                <div className="about-practices">
                    <section data-reveal="about-planning">
                        <h3>넥슨 · 성장 시스템과 상품 가격 기획</h3>
                        <p>메이플스토리2에서 여러 캐릭터를 키울 동기를 만들기 위해 <strong>리드 스킬 시스템</strong>을 제안했습니다. 직업별로 스킬 효과를 설계하고 테스트를 거쳐 밸런스를 조정한 뒤 라이브 서비스에 적용했습니다.</p>
                        <p>주년 이벤트에서는 구매 부담을 낮추기 위해 <strong>한정 상품을 일반 상품과 같은 가격에 판매</strong>하자고 제안했습니다. 판매 결과, 기존에 더 높은 가격으로 판매했던 한정 상품보다 높은 매출을 기록했습니다.</p>
                    </section>
                    <section data-reveal="about-design">
                        <h3>UI/UX 디자인 · 작은 화면에서 무엇을 먼저 보여줄까</h3>
                        <p>국립중앙박물관 소장품 페이지를 설계할 때는 유물 이름을 아는 사람과 목록을 둘러보는 사람을 함께 고려했습니다. 이름으로 찾을 때는 검색창을, 범위를 좁힐 때는 필터를 쓸 수 있게 했습니다. 모바일에서는 <strong>필터를 접고 유물 카드를 두 열로 배치</strong>해 소장품이 먼저 눈에 들어오도록 했습니다.</p>
                    </section>
                    <section data-reveal="about-collaboration">
                        <h3>협업 · 팀의 작업을 하나의 서비스로 연결</h3>
                        <p>Wavve + RetroV에서는 <strong>6인 팀을 이끌며</strong> 일반 목록과 TOP 랭킹에서 같은 작품 카드를 쓰도록 설계했습니다. 순위 정보가 있을 때만 카드에 숫자가 표시됩니다. Specialized에서는 <strong>4인 팀장</strong>으로 팀원들의 작업을 통합하고, 회원과 비회원 각각의 주문과 시승 예약 과정을 점검한 뒤 배포했습니다.</p>
                    </section>
                    <section data-reveal="about-implementation">
                        <h3>구현 · 선택하는 순간의 화면 동작까지 설계</h3>
                        <p>Specialized에서 타이어를 바꿀 때마다 3D 카메라가 움직여 옵션 간 차이를 비교하기 어려웠습니다. 그래서 <strong>부품 선택 단계가 바뀔 때만 카메라를 이동</strong>하도록 구현했습니다. 같은 단계에서는 사용자가 맞춰 둔 각도와 거리에서 부품만 바뀝니다.</p>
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
