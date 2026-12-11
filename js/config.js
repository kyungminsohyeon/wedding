/**
 * 모바일 청첩장 설정 파일 (CONFIG)
 */

const WEDDING_CONFIG = {
  // 1. 신랑 & 신부 기본 정보
  groom: {
    name: "진경민",
    englishName: "Kyung-Min",
    phone: "010-3618-5479",
    relation: "장남",
    father: {
      name: "진구영",
      alive: true
    },
    mother: {
      name: "이현실",
      alive: true
    },
    account: {
      bank: "새마을금고",
      number: "9003-3135-4421-8",
      holder: "진경민"
    },
    parentAccounts: [
      {
        relation: "아버지",
        name: "진구영",
        bank: "산업은행",
        number: "020-0403-4820-312",
        holder: "진구영"
      }
    ]
  },

  bride: {
    name: "박소현",
    englishName: "So-Hyeon",
    phone: "010-2114-0762",
    relation: "장녀",
    father: {
      name: "박노재",
      alive: true
    },
    mother: {
      name: "이혜원",
      alive: true
    },
    account: {
      bank: "신한은행",
      number: "110-525-153357",
      holder: "박소현"
    },
    parentAccounts: [
      {
        relation: "아버지",
        name: "박노재",
        bank: "기업은행",
        number: "112-063821-02-019",
        holder: "박노재"
      }
    ]
  },

  // 2. 예식 일시 (2027.02.28 일요일 오전 11시)
  weddingDate: {
    year: 2027,
    month: 2,
    day: 28,
    dayOfWeek: "일요일",
    time: "오전 11시",
    isoString: "2027-02-28T11:00:00+09:00"
  },

  // 3. 예식 장소 정보 (더화이트베일 4층 W홀)
  venue: {
    name: "더화이트베일",
    englishName: "THE WHITE VEIL",
    hall: "4층 W홀",
    address: "서울특별시 서초구 서초중앙로 14",
    addressDetail: "(서초동 1445-14)",
    tel: "02-3474-5000",
    coordinates: {
      lat: 37.484250,
      lng: 127.016350
    },
    naviLinks: {
      kakaoMap: "https://map.kakao.com/link/to/더화이트베일,37.484250,127.016350",
      naverMap: "https://map.naver.com/v5/search/%EB%8D%94%ED%99%94%EC%9D%B4%ED%8A%B8%EB%B2%A0%EC%9D%BC",
      tmap: "tmap://search?name=더화이트베일"
    },
    transport: {
      subway: "3호선 남부터미널역 4번 출구 (도보 2분)",
      bus: "남부터미널 / 서초동예술의전당 하차",
      parking: "맞은편 전용 주차타워 (2시간 무료 주차, 600대 동시 주차)"
    }
  },

  // 4. 감성 초대 문구 (2월 28일 늦겨울/초봄 감성)
  greeting: {
    title: "소중한 분들을 초대합니다",
    subtitle: "Two are better than one",
    message: `찬란한 겨울의 끝자락,
따스한 봄을 맞이하는 길목에서
서로 다른 길을 걸어오던 저희 두 사람이
이제 같은 곳을 바라보며 하나의 길을 걷고자 합니다.

서로를 아끼고 존중하며
기쁠 때나 슬플 때나 언제나 곁을 지키는
따뜻한 부부가 되겠습니다.

저희의 새로운 시작을 함께 축복해 주시면
더없는 기쁨으로 간직하겠습니다.`,
    englishMessage: `As winter draws to a close 
and the first whispers of spring arrive, 
two hearts who have walked different paths 
now choose to look in the same direction 
and journey forward as one.

With love and respect for one another, 
we promise to be a source 
of warmth and comfort, 
standing by each other's side 
through life's joys and sorrows.

It would mean the world to us 
if you would join us 
in celebrating and blessing 
the beginning of our new journey together.`
  },

  // 5. 갤러리 사진 목록
  gallery: [
    {
      full: "assets/images/HO_01437.jpg",
      opt: "assets/images/opt_HO_01437.jpg",
      thumb: "assets/images/opt_HO_01437.jpg",
      alt: "웨딩 화보 1",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00185-1.jpg",
      opt: "assets/images/HO_00185-1.jpg",
      thumb: "assets/images/HO_00185-1.jpg",
      alt: "웨딩 화보 2",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00110.jpg",
      opt: "assets/images/opt_HO_00110.jpg",
      thumb: "assets/images/opt_HO_00110.jpg",
      alt: "웨딩 화보 3",
      aspect: "portrait"
    },
    {
      full: "assets/images/FullSizeRender.jpeg",
      opt: "assets/images/opt_FullSizeRender.jpeg",
      thumb: "assets/images/opt_FullSizeRender.jpeg",
      alt: "웨딩 화보 4",
      aspect: "portrait"
    },
    {
      full: "assets/images/FullSizeRender__1_.jpeg",
      opt: "assets/images/opt_FullSizeRender__1_.jpeg",
      thumb: "assets/images/opt_FullSizeRender__1_.jpeg",
      alt: "웨딩 화보 5",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00241.jpg",
      opt: "assets/images/opt_HO_00241.jpg",
      thumb: "assets/images/opt_HO_00241.jpg",
      alt: "웨딩 화보 6",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_01403.jpg",
      opt: "assets/images/opt_HO_01403.jpg",
      thumb: "assets/images/opt_HO_01403.jpg",
      alt: "웨딩 화보 7",
      aspect: "landscape"
    },
    {
      full: "assets/images/HO_00435.jpg",
      opt: "assets/images/opt_HO_00435.jpg",
      thumb: "assets/images/opt_HO_00435.jpg",
      alt: "웨딩 화보 8",
      aspect: "portrait"
    },
    {
      full: "assets/images/FullSizeRender__2_.jpeg",
      opt: "assets/images/opt_FullSizeRender__2_.jpeg",
      thumb: "assets/images/opt_FullSizeRender__2_.jpeg",
      alt: "웨딩 화보 9",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00892.jpg",
      opt: "assets/images/opt_HO_00892.jpg",
      thumb: "assets/images/opt_HO_00892.jpg",
      alt: "웨딩 화보 10",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00840.jpg",
      opt: "assets/images/opt_HO_00840.jpg",
      thumb: "assets/images/opt_HO_00840.jpg",
      alt: "웨딩 화보 11",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_01139.jpg",
      opt: "assets/images/opt_HO_01139.jpg",
      thumb: "assets/images/opt_HO_01139.jpg",
      alt: "웨딩 화보 12",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_00363_2.jpg",
      opt: "assets/images/opt_HO_00363_2.jpg",
      thumb: "assets/images/opt_HO_00363_2.jpg",
      alt: "웨딩 화보 13",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_01210.jpg",
      opt: "assets/images/opt_HO_01210.jpg",
      thumb: "assets/images/opt_HO_01210.jpg",
      alt: "웨딩 화보 14",
      aspect: "landscape"
    },
    {
      full: "assets/images/HO_01586.jpg",
      opt: "assets/images/opt_HO_01586.jpg",
      thumb: "assets/images/opt_HO_01586.jpg",
      alt: "웨딩 화보 15",
      aspect: "landscape"
    },
    {
      full: "assets/images/HO_01788.jpg",
      opt: "assets/images/opt_HO_01788.jpg",
      thumb: "assets/images/opt_HO_01788.jpg",
      alt: "웨딩 화보 16",
      aspect: "landscape"
    },
    {
      full: "assets/images/HO_01978.jpg",
      opt: "assets/images/opt_HO_01978.jpg",
      thumb: "assets/images/opt_HO_01978.jpg",
      alt: "웨딩 화보 17",
      aspect: "portrait"
    },
    {
      full: "assets/images/FullSizeRender__3_.jpeg",
      opt: "assets/images/opt_FullSizeRender__3_.jpeg",
      thumb: "assets/images/opt_FullSizeRender__3_.jpeg",
      alt: "웨딩 화보 18",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_01083-1.jpg",
      opt: "assets/images/HO_01083-1.jpg",
      thumb: "assets/images/HO_01083-1.jpg",
      alt: "웨딩 화보 19",
      aspect: "portrait"
    },
    {
      full: "assets/images/HO_02448-1.jpg",
      opt: "assets/images/HO_02448-1.jpg",
      thumb: "assets/images/HO_02448-1.jpg",
      alt: "웨딩 화보 20",
      aspect: "portrait"
    }
  ],

  coverImage: "사진/main.jpeg",
  coverImageFull: "사진/main.jpeg"
};

if (typeof window !== 'undefined') {
  window.WEDDING_CONFIG = WEDDING_CONFIG;
}
