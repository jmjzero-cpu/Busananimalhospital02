$(document).ready(function() {
    
    /* =========================================
       PC & 모바일 연동 헤더 내비게이션 인터랙션
       ========================================= */
    // 윈도우 너비 상태를 기억할 변수
    var isMobile = $(window).width() <= 768;

    function initGnb() {
        // 이벤트를 초기화하여 중복 바인딩 방지
        $('.gnb > ul > li').off('mouseenter mouseleave');
        $('.gnb > ul > li > a').off('click');
        $('.gnb .depth2').hide();

        if (!isMobile) {
            // PC 디바이스 버전 슬라이딩 드롭다운 익스텐션
            $('.gnb > ul > li').on('mouseenter', function() {
                $(this).find('.depth2').stop().slideDown(250);
            }).on('mouseleave', function() {
                $(this).find('.depth2').stop().slideUp(200);
            });
        } else {
            // 모바일 디바이스 아코디언 토글 구조 작동
            $('.gnb > ul > li > a').on('click', function(e) {
                var $depth2 = $(this).next('.depth2');
                // 하위 메뉴(depth2)가 있는 경우에만 기본 링크 이동을 막고 아코디언 작동
                if ($depth2.length > 0) {
                    e.preventDefault();
                    if($depth2.is(':visible')){
                        $depth2.slideUp(200);
                    } else {
                        $('.gnb .depth2').slideUp(200);
                        $depth2.slideDown(250);
                    }
                }
            });
        }
    }

    // 초기 실행
    initGnb();

    // [개선] 리사이즈 할 때 '해상도 구간'이 바뀔 때만 gnb를 재설정하여 과부하 및 충돌 방지
    $(window).on('resize', function() {
        var currentWidth = $(window).width();
        var checkMobile = currentWidth <= 768;
        
        if (isMobile !== checkMobile) {
            isMobile = checkMobile;
            initGnb();
        }
    });

    // 모바일 햄버거 버튼 토글 핸들러
    $('.m-gnb-trigger').on('click', function() {
        $(this).toggleClass('active');
        $('.gnb').toggleClass('open');
    });


    /* =========================================
       의료장비 Swiper 슬라이더
       ========================================= */
    // Swiper 생성 시점을 안전하게 보장하기 위해 setTimeout을 미세하게 주거나 
    // HTML이 완전히 준비된 직후 실행되도록 합니다.
    setTimeout(function() {
        var equipmentSwiper = new Swiper('.equipment-swiper', {
            slidesPerView: 3,          /* 한 화면에 카드 3개 노출 */
            spaceBetween: 30,          /* 카드와 카드 사이의 여백 간격 */
            loop: true,                /* 무한 반복 회전 활성화 */
            
            // 화살표 네비게이션 매칭 변수 설정
            navigation: {
                nextEl: '.main-equipments .btn-next',
                prevEl: '.main-equipments .btn-prev',
            },
            
            // 모바일 등 해상도가 작아질 때 대응하는 반응형 스펙
            breakpoints: {
                320: { slidesPerView: 1, spaceBetween: 10 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 }
            }
        });
    }, 50);

}); // 전체 스크립트 마감 괄호