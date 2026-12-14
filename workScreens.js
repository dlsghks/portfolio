import wavveHome from './images/projects/details/wavve-home.webp'
import wavveRanking from './images/projects/details/wavve-ranking.webp'
import specializedMain from './images/projects/details/specialized-page-main.webp'
import specializedProducts from './images/projects/details/specialized-page-products.webp'
import specializedCommunity from './images/projects/details/specialized-page-community.webp'
import specializedReservation from './images/projects/details/specialized-page-reservation.webp'
import wavveLive from './images/projects/details/wavve-live.webp'
import wavve_genre from './images/projects/details/wavve-genre.webp'
import museum_notice from './images/projects/details/museum-notice.webp'
import museum_relic from './images/projects/details/museum-relic.webp'
import museum_relic_mobile from './images/projects/details/museum-relic-mobile.webp'
import museum_mobile from './images/projects/details/museum-mobile.webp'
import specialized_configurator from './images/projects/details/specialized-configurator.webp'
import specialized_camera from './images/projects/details/specialized-camera.webp'
import specialized_side_view from './images/projects/details/specialized-side-view.webp'

export const workScreens = {
    wavve: [
        [{ src: wavveHome, caption: '메인 화면 · 추천 배너와 방송사별 컬렉션 버튼', width: 1686, height: 1010 }],
        [{ src: wavveRanking, caption: '오늘의 TOP 랭킹 · 공통 작품 카드에 순위를 표시한 예시', width: 1686, height: 542 }],
        [{ src: wavve_genre, caption: '웨이브 드라마 메인 · 장르 메뉴와 추천 콘텐츠', width: 2200, height: 1375 }],
        [{ src: wavveLive, caption: '라이브 히어로 · 방송 정보, 시청하기, 진행 바', width: 1600, height: 1000 }],
    ],
    museum: [
        [{ src: museum_notice, caption: '데스크톱 공지 영역 · 유형별 탭과 목록', width: 2200, height: 1488 }],
        [{ src: museum_relic, caption: '소장품 · 국보·보물 페이지의 검색 조건과 유물 카드', width: 2200, height: 1375 }],
        [
            { src: museum_mobile, compact: true, caption: '알립니다 · 모바일 공지 목록', width: 840, height: 1610 },
            { src: museum_relic_mobile, compact: true, caption: '국보·보물 · 모바일 유물 목록', width: 840, height: 1610 },
        ],
    ],
    specialized: [
        [{ src: specialized_configurator, caption: '3D 커스터마이징 · 3D 뷰어와 카테고리 선택 단계', width: 1600, height: 1000 }],
        [{ src: specialized_camera, caption: '3D 커스터마이징 · 부품 선택 단계의 확대 시점', width: 1600, height: 1000 }],
        [{ src: specialized_side_view, caption: '3D 커스터마이징 · 자전거 전체를 보는 측면 시점', width: 1600, height: 1000 }],
    ],
}

export const specializedPageScreens = {
    main: [{ src: specializedMain, caption: '메인 페이지 · 3D 커스터마이징을 소개하는 히어로', width: 1600, height: 1000 }],
    products: [{ src: specializedProducts, caption: '상품 목록 · 자전거 모델과 가격 비교', width: 1600, height: 1000 }],
    community: [
        { src: specializedCommunity, caption: '라이더 커뮤니티 · 주제별 탭과 콘텐츠 카드', width: 1600, height: 1000 },
        { src: specializedReservation, caption: '시승 예약 · 모델과 사이즈 선택', width: 1600, height: 1000 },
    ],
}
