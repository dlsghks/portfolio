import wavve_genre from './images/projects/details/wavve-genre.webp'
import wavve_retrov from './images/projects/details/wavve-retrov.webp'
import wavve_login from './images/projects/details/wavve-login.webp'
import museum_notice from './images/projects/details/museum-notice.webp'
import museum_mobile from './images/projects/details/museum-mobile.webp'
import specialized_configurator from './images/projects/details/specialized-configurator.webp'
import specialized_side_view from './images/projects/details/specialized-side-view.webp'

export const workScreens = {
    wavve: [
        [{ src: wavve_genre, caption: '웨이브 드라마 메인 · 장르 메뉴와 추천 콘텐츠', width: 1320, height: 807 }],
        [{ src: wavve_retrov, caption: '상단 메뉴에서 연결되는 RetroV 메인', width: 1320, height: 807 }],
        [{ src: wavve_login, caption: '로그인 없이 쇼츠 좋아요를 누르면 표시되는 안내', width: 1320, height: 807 }],
    ],
    museum: [
        [{ src: museum_notice, caption: '데스크톱 공지 영역 · 유형별 탭과 목록', width: 1320, height: 893 }],
        [{ src: museum_mobile, caption: '모바일 공지 영역 · 탭과 목록의 세로 배치', width: 420, height: 805 }],
    ],
    specialized: [
        [{ src: specialized_configurator, caption: '개발 중 화면 · 3D 뷰어와 카테고리 선택 단계', width: 1320, height: 1047 }],
        [],
        [{ src: specialized_side_view, caption: '개발 중 화면 · 측면 보기 상태와 뷰어 조작 메뉴', width: 1195, height: 755 }],
    ],
}
