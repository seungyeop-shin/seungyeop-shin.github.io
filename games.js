/*
 * 오락실에 놓인 게임 목록. 게임을 추가하려면 해당 장르의 games에 한 덩어리를 더하면 됩니다.
 *   id    영문 이름 (겹치지 않게)
 *   name  간판에 적힐 이름
 *   desc  한두 문장 설명
 *   tags  짧은 안내 (2개 정도)
 *   url   게임 주소
 *   img   4:3 그림, img 폴더에 560x420 크기로
 *   color 오락기 몸통 색
 * 새 장르는 { genre, games } 덩어리를 하나 더 만들면 됩니다.
 */
window.ARCADE = [
  {
    genre: '보드게임',
    games: [
      { id: 'janggi', name: '장기', desc: '외통이면 내가 왕. 지면 놀림당합니다.', tags: ['컴퓨터 대국', '온라인 2인'], url: '/janggi-play/?g=janggi', img: 'img/janggi.jpg', color: '#b3261a' },
      { id: 'omok', name: '오목', desc: '다섯 개를 먼저 이으면 승리. 쌍삼은 금지.', tags: ['컴퓨터 대국', '온라인 2인'], url: '/janggi-play/?g=omok', img: 'img/omok.jpg', color: '#23272e' },
    ],
  },
  {
    genre: '퍼즐',
    games: [
      { id: 'sudoku', name: '스도쿠', desc: '클래식, 대각선, 킬러, 써모. 매일 새 문제도 나옵니다.', tags: ['혼자', '숫자 퍼즐'], url: '/sudoku-play/', img: 'img/sudoku.jpg', color: '#2458c4' },
      { id: 'sipjapohwa', name: '십자포화', desc: '털실 포탄을 쏘아 열두 띠 동물 십자수를 풀어냅니다.', tags: ['혼자', '색 맞추기'], url: '/sipjapohwa-play/', img: 'img/sipjapohwa.jpg', color: '#0f7a55' },
      { id: 'mellowlines', name: '말랑한줄', desc: '한 줄로 모든 칸을 채우고 동물 인형을 모읍니다.', tags: ['혼자', '한붓그리기'], url: '/mellowlines-play/', img: 'img/mellowlines.jpg', color: '#bf4527' },
    ],
  },
  {
    genre: '리듬',
    games: [
      { id: 'hanttam', name: '십이지 한땀', desc: '박자에 맞춰 톡! 판을 깰 때마다 쥐 십자수가 채워집니다.', tags: ['혼자', '한 손 리듬'], url: '/rhythm-play/', img: 'img/hanttam.jpg', color: '#24599a' },
    ],
  },
  {
    genre: '모험',
    games: [
      { id: 'gojang', name: '고장 되찾기', desc: '진짜 우리나라 지도를 걸으며 빼앗긴 땅을 되찾습니다.', tags: ['혼자', '시험판'], url: '/miryang-map-game/', img: 'img/gojang.jpg', color: '#5b3a8c' },
    ],
  },
];
