import specializedMain from './images/projects/details/specialized-page-main.webp'
import specializedProducts from './images/projects/details/specialized-page-products.webp'
import specializedCommunity from './images/projects/details/specialized-page-community.webp'
import specializedReservation from './images/projects/details/specialized-page-reservation.webp'
import wavve_genre from './images/projects/details/wavve-genre.webp'
import wavve_retrov from './images/projects/details/wavve-retrov.webp'
import wavve_login from './images/projects/details/wavve-login.webp'
import museum_notice from './images/projects/details/museum-notice.webp'
import museum_relic from './images/projects/details/museum-relic.webp'
import museum_relic_mobile from './images/projects/details/museum-relic-mobile.webp'
import museum_mobile from './images/projects/details/museum-mobile.webp'
import specialized_configurator from './images/projects/details/specialized-configurator.webp'
import specialized_camera from './images/projects/details/specialized-camera.webp'
import specialized_side_view from './images/projects/details/specialized-side-view.webp'

export const workScreens = {
    wavve: [
        [{ src: wavve_genre, caption: '웨이브 드라마 메인 · 장르 메뉴와 추천 콘텐츠', width: 2200, height: 1375 }],
        [{ src: wavve_retrov, caption: '상단 메뉴에서 연결되는 RetroV 메인', width: 2200, height: 1375 }],
        [{ src: wavve_login, caption: '로그인 없이 쇼츠 좋아요를 누르면 표시되는 안내', width: 1620, height: 1540 }],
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
        [{ src: specialized_configurator, caption: '개발 중 화면 · 3D 뷰어와 카테고리 선택 단계', width: 2048, height: 1625 }],
        [{ src: specialized_camera, caption: '개발 중 화면 · 부품 비교 시 카메라 시점 예시', width: 1195, height: 520 }],
        [{ src: specialized_side_view, caption: '개발 중 화면 · 측면 보기 상태와 뷰어 조작 메뉴', width: 1195, height: 755 }],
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
