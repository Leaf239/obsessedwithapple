import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Brain,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
  Timer,
} from "lucide-react";
import "./styles.css";

const asset = (name) => `./public/review-images/${name}`;

const heroImages = [
  {
    src: asset("macintosh-128k-wikimedia.png"),
    alt: "Macintosh 128K",
    className: "hero-device hero-device-a",
  },
  {
    src: asset("iphone-x-front-back.jpg"),
    alt: "iPhone X",
    className: "hero-device hero-device-b",
  },
  {
    src: asset("wwdc24-craig-stage.jpg"),
    alt: "Craig Federighi at WWDC24",
    className: "hero-device hero-device-c",
  },
];

const calibrationQuestions = [
  {
    id: "cal-iphone-gen",
    phase: "calibration",
    difficulty: 1,
    category: "제품 감별",
    prompt: "사진 속 제품은 어느 iPhone일까요?",
    image: asset("iphone-first-generation-wikimedia.jpg"),
    options: ["iPhone 1세대", "iPhone 3GS", "iPhone 4", "iPhone SE"],
    answer: "iPhone 1세대",
    note: "알루미늄 후면과 검은 하단 플라스틱이 1세대 iPhone의 큰 단서입니다.",
  },
  {
    id: "cal-current-ceo",
    phase: "calibration",
    difficulty: 1,
    category: "인물",
    prompt: "2026년 6월 기준 Apple의 CEO는 누구일까요?",
    options: ["Tim Cook", "John Ternus", "Craig Federighi", "Phil Schiller"],
    answer: "Tim Cook",
    note: "John Ternus는 2026년 9월 1일부로 CEO에 취임 예정인 인물입니다.",
  },
  {
    id: "cal-iphone-release",
    phase: "calibration",
    difficulty: 2,
    category: "역사",
    prompt: "1세대 iPhone이 미국에서 처음 출시된 날짜는?",
    options: ["2007년 6월 29일", "2007년 1월 9일", "2008년 7월 11일", "2010년 6월 24일"],
    answer: "2007년 6월 29일",
    note: "2007년 1월 9일은 Steve Jobs가 iPhone을 공개한 날입니다.",
  },
  {
    id: "cal-wwdc",
    phase: "calibration",
    difficulty: 1,
    category: "WWDC",
    prompt: "WWDC는 주로 무엇을 위한 행사일까요?",
    options: ["개발자와 플랫폼 발표", "오프라인 리테일 할인 행사", "하드웨어 수리 교육", "주주총회"],
    answer: "개발자와 플랫폼 발표",
    note: "WWDC는 Worldwide Developers Conference의 약자입니다.",
  },
  {
    id: "cal-swift-xcode",
    phase: "calibration",
    difficulty: 2,
    category: "개발자 지식",
    prompt: "Swift로 iOS 앱을 만들 때 가장 직접적으로 쓰는 Apple 개발 도구는?",
    options: ["Xcode", "Final Cut Pro", "Logic Pro", "Numbers"],
    answer: "Xcode",
    note: "Swift와 Xcode는 Apple 플랫폼 앱 개발의 핵심 조합입니다.",
  },
];

const adaptiveBank = [
  {
    id: "easy-steve-birthday",
    difficulty: 1,
    category: "역사",
    prompt: "Steve Jobs의 생일은 언제일까요?",
    options: ["1955년 2월 24일", "1955년 4월 1일", "1960년 8월 11일", "1976년 4월 1일"],
    answer: "1955년 2월 24일",
    note: "Apple 창립일인 1976년 4월 1일과 헷갈리기 쉽습니다.",
  },
  {
    id: "easy-imac-g3",
    difficulty: 1,
    category: "제품 감별",
    prompt: "사진 속 반투명 일체형 Mac은 무엇일까요?",
    image: asset("imac-g3-wikimedia.jpg"),
    options: ["iMac G3", "Mac mini", "Power Mac G4 Cube", "iBook G3"],
    answer: "iMac G3",
    note: "Bondi Blue 계열의 반투명 일체형 디자인이 상징적입니다.",
  },
  {
    id: "easy-iphone-x",
    difficulty: 1,
    category: "제품 감별",
    prompt: "홈 버튼이 사라지고 Face ID 시대를 연 이 모델은?",
    image: asset("iphone-x-front-back.jpg"),
    options: ["iPhone X", "iPhone 8", "iPhone 6s", "iPhone 11 Pro"],
    answer: "iPhone X",
    note: "iPhone X는 노치와 제스처 기반 조작을 대중화했습니다.",
  },
  {
    id: "mid-apple-ii",
    difficulty: 2,
    category: "제품 감별",
    prompt: "사진 속 초창기 Apple 컴퓨터는 무엇일까요?",
    image: asset("apple-ii-musee-bolo.jpg"),
    options: ["Apple II", "Lisa", "Macintosh Plus", "NeXTcube"],
    answer: "Apple II",
    note: "Apple II는 Apple의 초기 대중적 성공을 만든 제품군입니다.",
  },
  {
    id: "mid-craig-role",
    difficulty: 2,
    category: "인물",
    prompt: "Craig Federighi는 Apple에서 어떤 영역으로 가장 잘 알려져 있을까요?",
    image: asset("wwdc22-craig-federighi.jpg"),
    options: ["소프트웨어 엔지니어링", "리테일 운영", "칩 제조", "재무"],
    answer: "소프트웨어 엔지니어링",
    note: "WWDC 키노트에서 iOS, macOS 등 소프트웨어 발표를 자주 맡습니다.",
  },
  {
    id: "mid-swift",
    difficulty: 2,
    category: "개발자 지식",
    prompt: "Swift가 처음 공개된 Apple 행사는?",
    image: asset("swift-logo.svg"),
    options: ["WWDC 2014", "Macworld 2007", "WWDC 2020", "Special Event 2013"],
    answer: "WWDC 2014",
    note: "Swift는 Objective-C 이후 Apple 플랫폼 개발의 중심 언어가 됐습니다.",
  },
  {
    id: "mid-mac-portable",
    difficulty: 2,
    category: "제품 감별",
    prompt: "사진 속 제품은 Apple의 어떤 휴대용 Mac일까요?",
    image: asset("macintosh-portable-wikimedia.jpg"),
    options: ["Macintosh Portable", "PowerBook 100", "iBook G3", "MacBook Air"],
    answer: "Macintosh Portable",
    note: "이름은 Portable이지만 오늘날 기준으로는 상당히 크고 무거운 제품입니다.",
  },
  {
    id: "hard-g4-cube",
    difficulty: 3,
    category: "제품 감별",
    prompt: "투명 아크릴 큐브 안에 들어간 이 Mac은?",
    image: asset("power-mac-g4-cube-wikimedia.jpg"),
    options: ["Power Mac G4 Cube", "Mac Pro G5", "Mac Studio", "Macintosh TV"],
    answer: "Power Mac G4 Cube",
    note: "디자인은 전설적이지만 상업적으로는 오래가지 못한 제품입니다.",
  },
  {
    id: "hard-iphone-4",
    difficulty: 3,
    category: "제품 감별",
    prompt: "스테인리스 스틸 밴드와 평평한 유리 디자인으로 유명한 모델은?",
    image: asset("iphone-4-wikimedia.jpg"),
    options: ["iPhone 4", "iPhone 5c", "iPhone 3G", "iPhone XR"],
    answer: "iPhone 4",
    note: "iPhone 4는 Retina 디스플레이와 새로운 산업 디자인으로 큰 전환점이었습니다.",
  },
  {
    id: "hard-wwdc-2026",
    difficulty: 3,
    category: "WWDC",
    prompt: "WWDC 2026의 공식 일정은?",
    options: ["2026년 6월 8일-12일", "2026년 6월 2일-6일", "2026년 9월 9일-13일", "2026년 3월 4일"],
    answer: "2026년 6월 8일-12일",
    note: "연례 개발자 행사라 날짜 감각도 은근히 집착도 판별에 좋습니다.",
  },
  {
    id: "hard-xcode",
    difficulty: 3,
    category: "개발자 지식",
    prompt: "사진 속 앱 아이콘과 가장 관련 깊은 도구는?",
    image: asset("xcode-appstore-icon.png"),
    options: ["Xcode", "TestFlight", "SF Symbols", "Instruments"],
    answer: "Xcode",
    note: "Xcode는 Apple 플랫폼 앱을 만드는 통합 개발 환경입니다.",
  },
  {
    id: "hard-m2-wwdc",
    difficulty: 3,
    category: "WWDC",
    prompt: "Apple M2 칩 발표가 포함된 WWDC 키노트는 어느 해였을까요?",
    image: asset("wwdc22-m2-keynote.jpg"),
    options: ["WWDC 2022", "WWDC 2019", "WWDC 2020", "WWDC 2024"],
    answer: "WWDC 2022",
    note: "M2는 2022년 WWDC에서 MacBook Air와 함께 큰 비중으로 다뤄졌습니다.",
  },
  {
    id: "elite-mac-128k",
    difficulty: 4,
    category: "제품 감별",
    prompt: "사진 속 초기 Macintosh 모델을 가장 정확히 고르면?",
    image: asset("macintosh-128k-wikimedia.png"),
    options: ["Macintosh 128K", "Macintosh SE/30", "Macintosh Classic II", "Lisa 2"],
    answer: "Macintosh 128K",
    note: "1984년 Macintosh 계열의 출발점으로 보는 대표 모델입니다.",
  },
  {
    id: "elite-clamshell",
    difficulty: 4,
    category: "제품 감별",
    prompt: "조개껍데기 같은 형태로 불리는 사진 속 노트북은?",
    image: asset("ibook-g3-clamshell-wikimedia.jpg"),
    options: ["iBook G3 Clamshell", "PowerBook Duo", "MacBook Polycarbonate", "PowerBook G4 Titanium"],
    answer: "iBook G3 Clamshell",
    note: "색상과 손잡이, 곡선형 외형 때문에 별명이 강하게 남았습니다.",
  },
  {
    id: "elite-keynote-craig",
    difficulty: 4,
    category: "인물",
    prompt: "사진처럼 WWDC 키노트에서 Craig가 주로 맡는 발표 영역에 가장 가까운 것은?",
    image: asset("wwdc24-craig-ai-conversation.jpg"),
    options: ["플랫폼 소프트웨어와 개발자 기능", "오프라인 매장 확장", "공급망 회계", "Apple Music 라이브 공연"],
    answer: "플랫폼 소프트웨어와 개발자 기능",
    note: "Apple Intelligence 같은 소프트웨어 기능 발표에서도 Craig의 존재감이 큽니다.",
  },
  {
    id: "elite-hidden-backtap",
    difficulty: 4,
    category: "숨은 기능",
    prompt: "iPhone의 '뒷면 탭' 기능은 보통 어디에서 설정할까요?",
    options: ["손쉬운 사용 > 터치", "개인정보 보호 및 보안 > 분석", "배터리 > 배터리 성능 상태", "일반 > AirDrop"],
    answer: "손쉬운 사용 > 터치",
    note: "Apple의 숨은 기능 상당수는 손쉬운 사용 메뉴에 숨어 있습니다.",
  },
];

const eliteChallenge = [
  {
    id: "deep-ceo-transition",
    difficulty: 5,
    category: "엘리트",
    prompt: "Apple이 발표한 CEO 전환 일정에 따르면 John Ternus가 CEO에 취임하는 날짜는?",
    options: ["2026년 9월 1일", "2026년 6월 8일", "2027년 1월 9일", "2026년 4월 1일"],
    answer: "2026년 9월 1일",
    note: "2026년 6월 현재는 Tim Cook이 CEO이고, John Ternus는 차기 CEO입니다.",
  },
  {
    id: "deep-swiftui",
    difficulty: 5,
    category: "엘리트",
    prompt: "SwiftUI 세션 이미지와 가장 잘 맞는 설명은?",
    image: asset("wwdc22-swiftui-session.jpg"),
    options: ["선언형 UI 프레임워크", "동영상 편집 코덱", "Mac 하드웨어 진단 도구", "iCloud 결제 시스템"],
    answer: "선언형 UI 프레임워크",
    note: "SwiftUI는 상태 기반으로 UI를 선언하는 Apple 프레임워크입니다.",
  },
  {
    id: "deep-icon-composer",
    difficulty: 5,
    category: "엘리트",
    prompt: "사진 속 Xcode 관련 화면은 어떤 작업에 가장 가까울까요?",
    image: asset("xcode-icon-composer-screenshot.jpg"),
    options: ["앱 아이콘 구성", "오디오 마스터링", "실물 제품 렌더링", "매장 재고 관리"],
    answer: "앱 아이콘 구성",
    note: "최신 Xcode 흐름에서는 아이콘과 에셋 구성도 개발 경험의 일부로 다뤄집니다.",
  },
  {
    id: "deep-iphone-date",
    difficulty: 5,
    category: "엘리트",
    prompt: "1세대 iPhone의 '공개일'과 '출시일' 조합으로 맞는 것은?",
    options: ["공개 2007년 1월 9일 / 출시 2007년 6월 29일", "공개 2007년 6월 29일 / 출시 2008년 7월 11일", "공개 2008년 1월 9일 / 출시 2008년 6월 29일", "공개 2010년 1월 27일 / 출시 2010년 6월 24일"],
    answer: "공개 2007년 1월 9일 / 출시 2007년 6월 29일",
    note: "Apple 역사 문제에서 공개일과 출시일을 구분하면 엘리트 냄새가 납니다.",
  },
  {
    id: "deep-wwdc-keynote",
    difficulty: 5,
    category: "엘리트",
    prompt: "WWDC 키노트를 집착도 검사에 넣기 좋은 이유로 가장 적절한 것은?",
    image: asset("wwdc24-keynote-audience.jpg"),
    options: ["제품, OS, 개발자 생태계 지식이 동시에 드러난다", "항상 iPhone 가격만 발표한다", "오직 Apple Store 직원 교육 행사다", "주로 스포츠 중계를 진행한다"],
    answer: "제품, OS, 개발자 생태계 지식이 동시에 드러난다",
    note: "WWDC는 Apple 팬과 개발자 지식의 교차점입니다.",
  },
  {
    id: "deep-result-read",
    difficulty: 5,
    category: "엘리트",
    prompt: "이 검사에서 '제품 감별은 강하지만 개발자 지식은 약한 유형'에 가장 어울리는 코드는?",
    options: ["JONY", "SWFT", "CUPT", "INIT"],
    answer: "JONY",
    note: "JONY는 디자인과 제품 실루엣에 강한 성향으로 쓰는 결과 코드입니다.",
  },
];

const crazyChallenge = [
  {
    id: "crazy-apple-founded",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Computer Company가 설립된 날짜는?",
    options: ["1976년 4월 1일", "1977년 1월 3일", "1980년 12월 12일", "1984년 1월 24일"],
    answer: "1976년 4월 1일",
    note: "만우절이자 Apple의 시작일입니다.",
  },
  {
    id: "crazy-incorporated",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Computer, Inc.로 법인화된 날짜는?",
    options: ["1977년 1월 3일", "1976년 4월 1일", "1980년 12월 12일", "1997년 8월 6일"],
    answer: "1977년 1월 3일",
    note: "설립일과 법인화 날짜를 구분해야 하는 문제입니다.",
  },
  {
    id: "crazy-apple-ipo",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple의 IPO가 있었던 날짜는?",
    options: ["1980년 12월 12일", "1977년 6월 5일", "1984년 1월 24일", "1998년 8월 15일"],
    answer: "1980년 12월 12일",
    note: "Apple은 1980년 12월 상장했습니다.",
  },
  {
    id: "crazy-macintosh-intro",
    difficulty: 6,
    category: "Crazy",
    prompt: "오리지널 Macintosh가 공식 출시된 날짜는?",
    options: ["1984년 1월 24일", "1983년 1월 19일", "1985년 9월 17일", "1984년 4월 1일"],
    answer: "1984년 1월 24일",
    note: "1984 광고와 함께 자주 묶이는 상징적인 날짜입니다.",
  },
  {
    id: "crazy-lisa",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Lisa가 처음 발표된 해는?",
    options: ["1983년", "1979년", "1984년", "1986년"],
    answer: "1983년",
    note: "Lisa는 Macintosh보다 앞선 GUI 기반 Apple 컴퓨터였습니다.",
  },
  {
    id: "crazy-newton",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Newton MessagePad가 처음 출시된 해는?",
    options: ["1993년", "1989년", "1996년", "2001년"],
    answer: "1993년",
    note: "Newton은 PDA 계열로, 후대 모바일 기기 이야기에서 자주 언급됩니다.",
  },
  {
    id: "crazy-next-acquisition",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple이 NeXT 인수 의사를 발표한 해는?",
    options: ["1996년", "1994년", "1997년", "2000년"],
    answer: "1996년",
    note: "NeXT 인수는 Steve Jobs가 Apple로 돌아오는 결정적 계기였습니다.",
  },
  {
    id: "crazy-think-different",
    difficulty: 6,
    category: "Crazy",
    prompt: "'Think different' 캠페인이 시작된 해는?",
    options: ["1997년", "1984년", "2001년", "2007년"],
    answer: "1997년",
    note: "Steve Jobs 복귀 이후 Apple 브랜드 재정비의 상징입니다.",
  },
  {
    id: "crazy-imac-g3-year",
    difficulty: 6,
    category: "Crazy",
    prompt: "iMac G3가 처음 공개된 해는?",
    options: ["1998년", "1997년", "1999년", "2001년"],
    answer: "1998년",
    note: "반투명 일체형 iMac은 1998년 Apple 부활 서사의 핵심 제품입니다.",
  },
  {
    id: "crazy-mac-os-x",
    difficulty: 6,
    category: "Crazy",
    prompt: "Mac OS X 10.0의 코드명은?",
    options: ["Cheetah", "Puma", "Jaguar", "Tiger"],
    answer: "Cheetah",
    note: "10.0 Cheetah, 10.1 Puma, 10.2 Jaguar 순서입니다.",
  },
  {
    id: "crazy-ipod-date",
    difficulty: 6,
    category: "Crazy",
    prompt: "오리지널 iPod이 공개된 날짜는?",
    options: ["2001년 10월 23일", "2001년 1월 9일", "2003년 4월 28일", "2007년 1월 9일"],
    answer: "2001년 10월 23일",
    note: "iPod은 Mac 중심 전략에서 디지털 허브 전략으로 넘어가는 상징입니다.",
  },
  {
    id: "crazy-itunes-store",
    difficulty: 6,
    category: "Crazy",
    prompt: "iTunes Music Store가 처음 출시된 해는?",
    options: ["2003년", "2001년", "2004년", "2007년"],
    answer: "2003년",
    note: "음악 유통과 iPod 생태계를 연결한 중요한 전환점입니다.",
  },
  {
    id: "crazy-intel-transition",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple이 Mac의 Intel 전환을 발표한 WWDC는?",
    options: ["WWDC 2005", "WWDC 2001", "WWDC 2007", "WWDC 2010"],
    answer: "WWDC 2005",
    note: "PowerPC에서 Intel로의 전환 발표는 WWDC 2005에서 이루어졌습니다.",
  },
  {
    id: "crazy-iphone-announced",
    difficulty: 6,
    category: "Crazy",
    prompt: "iPhone이 처음 공개된 Macworld 키노트 날짜는?",
    options: ["2007년 1월 9일", "2007년 6월 29일", "2008년 7월 11일", "2010년 1월 27일"],
    answer: "2007년 1월 9일",
    note: "출시일이 아니라 공개일을 묻는 문제입니다.",
  },
  {
    id: "crazy-app-store",
    difficulty: 6,
    category: "Crazy",
    prompt: "iPhone App Store가 처음 열린 해는?",
    options: ["2008년", "2007년", "2009년", "2010년"],
    answer: "2008년",
    note: "App Store는 iPhone 3G 시기와 함께 본격적으로 열렸습니다.",
  },
  {
    id: "crazy-ipad-announced",
    difficulty: 6,
    category: "Crazy",
    prompt: "iPad가 처음 공개된 날짜는?",
    options: ["2010년 1월 27일", "2010년 4월 3일", "2009년 9월 9일", "2011년 3월 2일"],
    answer: "2010년 1월 27일",
    note: "출시일과 공개일이 또 갈리는 대표 문제입니다.",
  },
  {
    id: "crazy-retina-macbook",
    difficulty: 6,
    category: "Crazy",
    prompt: "Retina MacBook Pro가 처음 공개된 WWDC는?",
    options: ["WWDC 2012", "WWDC 2010", "WWDC 2014", "WWDC 2016"],
    answer: "WWDC 2012",
    note: "Retina 디스플레이가 MacBook Pro 라인에 강하게 각인된 시점입니다.",
  },
  {
    id: "crazy-apple-silicon",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Silicon 전환이 공식 발표된 WWDC는?",
    options: ["WWDC 2020", "WWDC 2019", "WWDC 2021", "WWDC 2017"],
    answer: "WWDC 2020",
    note: "M1 출시는 같은 해 가을, 전환 발표는 WWDC 2020입니다.",
  },
  {
    id: "crazy-vision-pro",
    difficulty: 6,
    category: "Crazy",
    prompt: "Apple Vision Pro가 처음 공개된 WWDC는?",
    options: ["WWDC 2023", "WWDC 2020", "WWDC 2022", "WWDC 2024"],
    answer: "WWDC 2023",
    note: "Vision Pro는 2023년 WWDC의 핵심 발표였습니다.",
  },
  {
    id: "crazy-swift-year",
    difficulty: 6,
    category: "Crazy",
    prompt: "Swift 프로그래밍 언어가 처음 공개된 해는?",
    options: ["2014년", "2012년", "2015년", "2020년"],
    answer: "2014년",
    note: "Swift는 WWDC 2014에서 공개됐습니다.",
  },
];

const categories = [
  { icon: BadgeCheck, title: "제품 감별", body: "iPhone, Mac, iPod, Apple Watch의 생김새와 세대 구분" },
  { icon: Brain, title: "역사와 인물", body: "Steve Jobs, Craig Federighi, CEO, keynote 순간들" },
  { icon: Code2, title: "개발자 지식", body: "WWDC, Swift, Xcode, 숨은 기능과 생태계 이해도" },
];

const resultTypes = ["CUPT", "JONY", "SWFT", "CRZY"];
const adaptiveTarget = 16;

function getCalibrationLabel(score) {
  if (score <= 2) return { level: 1, title: "입문자 모드", body: "제품과 인물 중심의 쉬운 문제부터 천천히 시작합니다." };
  if (score <= 4) return { level: 2, title: "애플러 모드", body: "제품 감별과 WWDC 맥락을 섞어 난이도를 올립니다." };
  return { level: 3, title: "쿠퍼티노 근처 모드", body: "초반부터 세대, 날짜, 개발자 지식까지 꽤 빡빡하게 갑니다." };
}

function pickNextQuestion(answers, currentDifficulty) {
  const used = new Set([...calibrationQuestions, ...answers.map((item) => item.question)].map((item) => item.id));
  const pool = adaptiveBank.filter((question) => !used.has(question.id));
  return (
    pool.find((question) => question.difficulty === currentDifficulty) ||
    pool.find((question) => question.difficulty === currentDifficulty + 1) ||
    pool.find((question) => question.difficulty === currentDifficulty - 1) ||
    pool[0]
  );
}

function shuffleOptions(options) {
  return [...options].sort(() => Math.random() - 0.5);
}

function getResult(totalCorrect, totalCount, categoryStats, eliteCorrect, didElite, crazyCorrect, didCrazy) {
  const accuracy = totalCorrect / totalCount;
  const topCategory = Object.entries(categoryStats).sort((a, b) => b[1].correct - a[1].correct)[0]?.[0] || "제품 감별";

  if (didCrazy && crazyCorrect >= 16) {
    return {
      code: "CRZY",
      title: "Apple Archive 망령형",
      body: "날짜, 전환기, OS 코드명까지 텍스트만 보고 버팁니다. 이건 팬심보다 아카이브 습관에 가깝습니다.",
    };
  }

  if (didElite && eliteCorrect >= 5) {
    return {
      code: "CUPT",
      title: "Cupertino 순례자형",
      body: "제품 실루엣, WWDC 맥락, 개발자 도구, 날짜 암기까지 거의 전 영역에서 흔들림이 없습니다.",
    };
  }

  if (topCategory === "개발자 지식" || topCategory === "WWDC" || topCategory === "엘리트") {
    return {
      code: "SWFT",
      title: "Swift 문법으로 말하는 형",
      body: "키노트보다 세션, 광고보다 SDK에 더 반응하는 개발자형 Apple 집착입니다.",
    };
  }

  if (topCategory === "제품 감별" || accuracy >= 0.72) {
    return {
      code: "JONY",
      title: "모서리 반경 감별사형",
      body: "세대별 외형 변화와 디자인 단서에 강합니다. 사진 문제에서 특히 빠르게 치고 나갑니다.",
    };
  }

  return {
    code: "AAPL",
    title: "건강한 Apple 호감형",
    body: "핵심 제품과 유명한 순간은 잘 알고 있지만, 아직 연표와 개발자 영역은 탐험할 여지가 있습니다.",
  };
}

function downloadResultCard({ result, accuracy, totalCount, modeLabel }) {
  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = 1080 * scale;
  canvas.height = 1350 * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = "#f5f5f7";
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#d2d2d7";
  ctx.lineWidth = 2;
  roundRect(ctx, 72, 72, 936, 1206, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#6e6e73";
  ctx.font = "700 28px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("APPLE OBSESSION TEST", 120, 160);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = "900 156px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(result.code, 112, 340);

  ctx.font = "800 54px -apple-system, BlinkMacSystemFont, sans-serif";
  wrapCanvasText(ctx, result.title, 120, 440, 820, 64);
  ctx.fillStyle = "#6e6e73";
  ctx.font = "400 34px -apple-system, BlinkMacSystemFont, sans-serif";
  wrapCanvasText(ctx, result.body, 120, 560, 820, 48);

  const stats = [
    ["정답률", `${accuracy}%`],
    ["풀이 문항", `${totalCount}문항`],
    ["Crazy", modeLabel],
  ];
  stats.forEach(([label, value], index) => {
    const x = 120 + index * 280;
    ctx.fillStyle = "#fbfbfd";
    ctx.strokeStyle = "#d2d2d7";
    roundRect(ctx, x, 820, 240, 150, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#6e6e73";
    ctx.font = "700 24px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(label, x + 28, 872);
    ctx.fillStyle = "#1d1d1f";
    ctx.font = "900 44px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(value, x + 28, 936);
  });

  ctx.fillStyle = "#1d1d1f";
  ctx.font = "700 30px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Are you obsessed with Apple?", 120, 1148);
  ctx.fillStyle = "#6e6e73";
  ctx.font = "400 24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("결과를 저장하고 친구에게 Apple 집착도를 물어보세요.", 120, 1190);

  const link = document.createElement("a");
  link.download = `apple-obsession-${result.code}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });

  if (line) ctx.fillText(line, x, currentY);
}

function App() {
  const [phase, setPhase] = useState("home");
  const [calibrationIndex, setCalibrationIndex] = useState(0);
  const [calibrationAnswers, setCalibrationAnswers] = useState([]);
  const [adaptiveAnswers, setAdaptiveAnswers] = useState([]);
  const [eliteAnswers, setEliteAnswers] = useState([]);
  const [crazyAnswers, setCrazyAnswers] = useState([]);
  const [selected, setSelected] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [currentDifficulty, setCurrentDifficulty] = useState(2);
  const [streak, setStreak] = useState(0);
  const [eliteIndex, setEliteIndex] = useState(0);
  const [crazyIndex, setCrazyIndex] = useState(0);

  const calibrationScore = calibrationAnswers.filter((item) => item.correct).length;
  const calibration = getCalibrationLabel(calibrationScore);
  const currentCalibration = calibrationQuestions[calibrationIndex];
  const currentAdaptive = useMemo(
    () => pickNextQuestion(adaptiveAnswers, currentDifficulty),
    [adaptiveAnswers, currentDifficulty]
  );
  const currentElite = eliteChallenge[eliteIndex];
  const currentCrazy = crazyChallenge[crazyIndex];
  const activeQuestion =
    phase === "calibration"
      ? currentCalibration
      : phase === "quiz"
        ? currentAdaptive
        : phase === "crazy"
          ? currentCrazy
          : currentElite;

  const allAnswers = [...calibrationAnswers, ...adaptiveAnswers, ...eliteAnswers, ...crazyAnswers];
  const totalCorrect = allAnswers.filter((item) => item.correct).length;
  const categoryStats = allAnswers.reduce((stats, item) => {
    const key = item.question.category;
    stats[key] = stats[key] || { total: 0, correct: 0 };
    stats[key].total += 1;
    stats[key].correct += item.correct ? 1 : 0;
    return stats;
  }, {});

  const adaptiveCorrect = adaptiveAnswers.filter((item) => item.correct).length;
  const eliteQualified = calibrationScore >= 4 && adaptiveAnswers.length >= adaptiveTarget && adaptiveCorrect >= 12;
  const eliteCorrect = eliteAnswers.filter((item) => item.correct).length;
  const crazyUnlocked = eliteAnswers.length === eliteChallenge.length && eliteCorrect >= 5;
  const crazyCorrect = crazyAnswers.filter((item) => item.correct).length;
  const wrongAnswers = allAnswers.filter((item) => !item.correct);
  const result = getResult(
    totalCorrect,
    Math.max(allAnswers.length, 1),
    categoryStats,
    eliteCorrect,
    eliteAnswers.length > 0,
    crazyCorrect,
    crazyAnswers.length > 0
  );

  function startTest() {
    setPhase("calibration");
    setSelected("");
    setRevealed(false);
  }

  function resetTest() {
    setPhase("home");
    setCalibrationIndex(0);
    setCalibrationAnswers([]);
    setAdaptiveAnswers([]);
    setEliteAnswers([]);
    setCrazyAnswers([]);
    setSelected("");
    setRevealed(false);
    setCurrentDifficulty(2);
    setStreak(0);
    setEliteIndex(0);
    setCrazyIndex(0);
  }

  async function copyResultText(accuracy, modeLabel) {
    const text = `내 Apple 집착도 결과는 ${result.code} (${result.title})\n정답률 ${accuracy}% · ${allAnswers.length}문항 · Crazy ${modeLabel}\n${result.body}`;
    await navigator.clipboard?.writeText(text);
  }

  function confirmAnswer() {
    if (!selected) return;
    setRevealed(true);
  }

  function nextQuestion() {
    const correct = selected === activeQuestion.answer;
    const answer = { question: activeQuestion, selected, correct };

    if (phase === "calibration") {
      const nextAnswers = [...calibrationAnswers, answer];
      setCalibrationAnswers(nextAnswers);
      setSelected("");
      setRevealed(false);

      if (calibrationIndex < calibrationQuestions.length - 1) {
        setCalibrationIndex((index) => index + 1);
        return;
      }

      const nextScore = nextAnswers.filter((item) => item.correct).length;
      setCurrentDifficulty(getCalibrationLabel(nextScore).level);
      setPhase("quiz");
      return;
    }

    if (phase === "quiz") {
      const nextAnswers = [...adaptiveAnswers, answer];
      const nextStreak = correct ? streak + 1 : Math.min(streak - 1, 0);
      const nextDifficulty = correct && nextStreak >= 2 ? Math.min(currentDifficulty + 1, 4) : !correct ? Math.max(currentDifficulty - 1, 1) : currentDifficulty;

      setAdaptiveAnswers(nextAnswers);
      setStreak(nextStreak);
      setCurrentDifficulty(nextDifficulty);
      setSelected("");
      setRevealed(false);

      const nextCorrect = nextAnswers.filter((item) => item.correct).length;
      if (nextAnswers.length >= adaptiveTarget) {
        setPhase(calibrationScore >= 4 && nextCorrect >= 12 ? "elite-intro" : "result");
      }
      return;
    }

    if (phase === "elite") {
      const nextAnswers = [...eliteAnswers, answer];
      const nextEliteCorrect = nextAnswers.filter((item) => item.correct).length;
      setEliteAnswers(nextAnswers);
      setSelected("");
      setRevealed(false);

      if (eliteIndex < eliteChallenge.length - 1) {
        setEliteIndex((index) => index + 1);
      } else {
        setPhase(nextEliteCorrect >= 5 ? "crazy-intro" : "result");
      }
      return;
    }

    if (phase === "crazy") {
      setCrazyAnswers((answers) => [...answers, answer]);
      setSelected("");
      setRevealed(false);

      if (crazyIndex < crazyChallenge.length - 1) {
        setCrazyIndex((index) => index + 1);
      } else {
        setPhase("result");
      }
    }
  }

  function renderTopbar() {
    return (
      <nav className="topbar" aria-label="Main navigation">
        <button className="brand brand-button" onClick={() => setPhase("home")}>
          <span className="brand-mark"></span>
          Apple Obsession Test
        </button>
        <div className="nav-actions">
          {phase !== "home" && (
            <button className="ghost-button" onClick={resetTest}>
              처음으로
            </button>
          )}
          {phase === "home" && <button className="ghost-button">결과 유형 보기</button>}
        </div>
      </nav>
    );
  }

  function renderHome() {
    return (
      <>
        <section className="shell hero">
          {renderTopbar()}
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">MBTI처럼 보는 Apple 집착도 검사</p>
              <h1>당신은 Apple에 얼마나 깊게 빠져 있나요?</h1>
              <p className="lead">
                쉬운 5문제로 수준을 먼저 파악한 뒤, 제품 감별부터 WWDC, 숨은 기능,
                인물과 개발자 도구까지 난이도를 맞춰 질문합니다.
              </p>
              <div className="cta-row">
                <button className="primary-button" onClick={startTest}>
                  검사 시작
                  <ArrowRight size={18} />
                </button>
                <div className="time-note">
                  <Timer size={16} />
                  약 8-12분
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Apple knowledge collage">
              {heroImages.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} className={image.className} />
              ))}
              <div className="score-card">
                <span>예상 결과</span>
                <strong>CUPT</strong>
                <small>Cupertino 순례자형</small>
              </div>
            </div>
          </div>
        </section>

        <section className="shell section calibration-section">
          <div className="section-heading">
            <p className="eyebrow">첫 5문제는 가볍게</p>
            <h2>처음부터 어렵게 묻지 않습니다.</h2>
            <p>
              초반 답변으로 난이도를 조정해 초심자는 이탈하지 않고, 고인물은 바로
              지루하지 않은 문제로 넘어갑니다.
            </p>
          </div>
          <div className="question-list">
            {calibrationQuestions.map((question, index) => (
              <article className="question-row" key={question.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{question.prompt}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section">
          <div className="category-grid">
            {categories.map(({ icon: Icon, title, body }) => (
              <article className="category-card" key={title}>
                <Icon size={22} />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section result-section">
          <div>
            <p className="eyebrow">재미 요소</p>
            <h2>점수 대신 유형으로 기억되게</h2>
            <p>
              정답률, 반응 시간, 카테고리별 강점을 조합해 MBTI처럼 짧고 공유하기 쉬운
              Apple 성향 코드를 만듭니다.
            </p>
          </div>
          <div className="result-codes" aria-label="Sample result types">
            {resultTypes.map((type) => (
              <span key={type}>
                <Sparkles size={15} />
                {type}
              </span>
            ))}
          </div>
        </section>
      </>
    );
  }

  function renderQuiz() {
    const progressTotal = phase === "calibration" ? 5 : adaptiveTarget;
    const progressNow = phase === "calibration" ? calibrationIndex + 1 : adaptiveAnswers.length + 1;
    const progressLabel = phase === "calibration" ? "수준 파악" : calibration.title;

    return (
      <section className="shell quiz-shell">
        {renderTopbar()}
        <div className="quiz-layout">
          <aside className="quiz-panel">
            <button className="back-link" onClick={resetTest}>
              <ArrowLeft size={16} />
              메인으로
            </button>
            <p className="eyebrow">{progressLabel}</p>
            <h2>{phase === "calibration" ? "먼저 5문제로 감을 봅니다." : "이제 난이도가 반응합니다."}</h2>
            <p>{phase === "calibration" ? "너무 어려운 문제로 시작하지 않도록 현재 Apple 지식 밀도를 측정합니다." : calibration.body}</p>
            <div className="meter">
              <span style={{ width: `${Math.min(100, (progressNow / progressTotal) * 100)}%` }} />
            </div>
            <div className="quiz-stats">
              <span>{progressNow}/{progressTotal}</span>
              <span>난이도 {phase === "calibration" ? activeQuestion.difficulty : currentDifficulty}</span>
              <span>정답 {totalCorrect}/{allAnswers.length}</span>
            </div>
          </aside>

          <QuestionCard
            question={activeQuestion}
            selected={selected}
            revealed={revealed}
            onSelect={setSelected}
            onConfirm={confirmAnswer}
            onNext={nextQuestion}
          />
        </div>
      </section>
    );
  }

  function renderEliteIntro() {
    return (
      <section className="shell quiz-shell compact-screen">
        {renderTopbar()}
        <div className="elite-gate">
          <p className="eyebrow">Elite Challenge Unlocked</p>
          <h1>이 정도면 그냥 결과를 내기엔 아깝습니다.</h1>
          <p className="lead">
            초반 5문제와 적응형 라운드에서 충분히 높은 정답률을 기록했습니다.
            마지막 6문제는 날짜, WWDC, 개발자 도구, 제품 디테일까지 더 깊게 들어갑니다.
          </p>
          <div className="cta-row">
            <button className="primary-button" onClick={() => setPhase("elite")}>
              심화 문제 풀기
              <ArrowRight size={18} />
            </button>
            <button className="ghost-button" onClick={() => setPhase("result")}>
              바로 결과 보기
            </button>
          </div>
        </div>
      </section>
    );
  }

  function renderElite() {
    return (
      <section className="shell quiz-shell">
        {renderTopbar()}
        <div className="quiz-layout">
          <aside className="quiz-panel elite-panel">
            <p className="eyebrow">심화 라운드</p>
            <h2>엘리트 판별 문제</h2>
            <p>여기부터는 Apple 뉴스를 꾸준히 보고, 제품 역사와 개발자 생태계를 같이 알아야 유리합니다.</p>
            <div className="meter">
              <span style={{ width: `${((eliteIndex + 1) / eliteChallenge.length) * 100}%` }} />
            </div>
            <div className="quiz-stats">
              <span>{eliteIndex + 1}/{eliteChallenge.length}</span>
              <span>난이도 5</span>
              <span>심화 정답 {eliteAnswers.filter((item) => item.correct).length}/{eliteAnswers.length}</span>
            </div>
          </aside>

          <QuestionCard
            question={activeQuestion}
            selected={selected}
            revealed={revealed}
            onSelect={setSelected}
            onConfirm={confirmAnswer}
            onNext={nextQuestion}
          />
        </div>
      </section>
    );
  }

  function renderCrazyIntro() {
    return (
      <section className="shell quiz-shell compact-screen">
        {renderTopbar()}
        <div className="elite-gate crazy-gate">
          <p className="eyebrow">Crazy Mode Unlocked</p>
          <h1>여기부터는 이미지 없이 텍스트만으로 갑니다.</h1>
          <p className="lead">
            Elite Challenge를 통과했습니다. Crazy Mode는 Apple 연표, 전환기, OS 코드명,
            제품 공개일을 섞은 20문항 추가 시험입니다. 사진 단서는 없습니다.
          </p>
          <div className="cta-row">
            <button className="primary-button" onClick={() => setPhase("crazy")}>
              Crazy Mode 시작
              <ArrowRight size={18} />
            </button>
            <button className="ghost-button" onClick={() => setPhase("result")}>
              결과 먼저 보기
            </button>
          </div>
        </div>
      </section>
    );
  }

  function renderCrazy() {
    return (
      <section className="shell quiz-shell">
        {renderTopbar()}
        <div className="quiz-layout">
          <aside className="quiz-panel elite-panel">
            <p className="eyebrow">Crazy Mode</p>
            <h2>텍스트 지옥 20문항</h2>
            <p>이미지 없이 날짜, 코드명, 전환기만으로 푸는 최상위 추가 시험입니다.</p>
            <div className="meter">
              <span style={{ width: `${((crazyIndex + 1) / crazyChallenge.length) * 100}%` }} />
            </div>
            <div className="quiz-stats">
              <span>{crazyIndex + 1}/{crazyChallenge.length}</span>
              <span>난이도 6</span>
              <span>Crazy 정답 {crazyCorrect}/{crazyAnswers.length}</span>
            </div>
          </aside>

          <QuestionCard
            question={activeQuestion}
            selected={selected}
            revealed={revealed}
            onSelect={setSelected}
            onConfirm={confirmAnswer}
            onNext={nextQuestion}
          />
        </div>
      </section>
    );
  }

  function renderResult() {
    const accuracy = Math.round((totalCorrect / Math.max(allAnswers.length, 1)) * 100);
    const rows = Object.entries(categoryStats);
    const crazyLabel = crazyUnlocked ? (crazyAnswers.length ? `${crazyCorrect}/${crazyAnswers.length}` : "해금") : "미해금";

    return (
      <section className="shell quiz-shell compact-screen">
        {renderTopbar()}
        <div className="result-stack">
          <div className="final-card">
            <p className="eyebrow">검사 결과</p>
            <div className="final-code">{result.code}</div>
            <h1>{result.title}</h1>
            <p className="lead">{result.body}</p>
            <div className="final-grid">
              <article>
                <span>총 정답률</span>
                <strong>{accuracy}%</strong>
              </article>
              <article>
                <span>풀이 문항</span>
                <strong>{allAnswers.length}문항</strong>
              </article>
            <article>
              <span>Crazy Mode</span>
              <strong>{crazyLabel}</strong>
            </article>
            </div>
            <div className="category-breakdown">
              {rows.map(([name, stat]) => (
                <span key={name}>
                  {name} {stat.correct}/{stat.total}
                </span>
              ))}
            </div>
            <div className="share-panel">
              <div>
                <h3>결과 공유 카드</h3>
                <p>현재 결과를 미니멀한 세로형 PNG 카드로 저장하거나, 공유용 텍스트를 복사할 수 있습니다.</p>
              </div>
              <div className="share-actions">
                <button
                  className="ghost-button"
                  onClick={() => downloadResultCard({ result, accuracy, totalCount: allAnswers.length, modeLabel: crazyLabel })}
                >
                  <Download size={17} />
                  카드 저장
                </button>
                <button className="ghost-button" onClick={() => copyResultText(accuracy, crazyLabel)}>
                  <Copy size={17} />
                  텍스트 복사
                </button>
              </div>
            </div>
            <div className="cta-row">
              {crazyUnlocked && crazyAnswers.length === 0 && (
                <button className="primary-button" onClick={() => setPhase("crazy")}>
                  Crazy Mode 풀기
                  <ArrowRight size={18} />
                </button>
              )}
              <button className="primary-button" onClick={resetTest}>
                다시 검사
                <RotateCcw size={18} />
              </button>
              <button className="ghost-button" onClick={() => setPhase("home")}>
                메인 보기
              </button>
            </div>
          </div>

          <WrongAnswerNote wrongAnswers={wrongAnswers} />
        </div>
      </section>
    );
  }

  return (
    <main>
      {phase === "home" && renderHome()}
      {(phase === "calibration" || phase === "quiz") && renderQuiz()}
      {phase === "elite-intro" && renderEliteIntro()}
      {phase === "elite" && renderElite()}
      {phase === "crazy-intro" && renderCrazyIntro()}
      {phase === "crazy" && renderCrazy()}
      {phase === "result" && renderResult()}
    </main>
  );
}

function WrongAnswerNote({ wrongAnswers }) {
  return (
    <section className="wrong-note">
      <div className="wrong-note-heading">
        <div>
          <p className="eyebrow">오답 노트</p>
          <h2>{wrongAnswers.length ? "놓친 부분만 다시 봅니다." : "틀린 문제가 없습니다."}</h2>
        </div>
        <span>{wrongAnswers.length}개</span>
      </div>

      {wrongAnswers.length === 0 ? (
        <p className="wrong-empty">이번 라운드는 복습할 오답이 없습니다. 바로 Elite Challenge 난이도를 더 올려도 됩니다.</p>
      ) : (
        <div className="wrong-list">
          {wrongAnswers.map((item, index) => (
            <article className="wrong-item" key={`${item.question.id}-${index}`}>
              <div className="wrong-index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <div className="wrong-meta">
                  <span>{item.question.category}</span>
                  <span>Level {item.question.difficulty}</span>
                </div>
                <h3>{item.question.prompt}</h3>
                <dl>
                  <div>
                    <dt>내 답</dt>
                    <dd>{item.selected}</dd>
                  </div>
                  <div>
                    <dt>정답</dt>
                    <dd>{item.question.answer}</dd>
                  </div>
                </dl>
                <p>{item.question.note}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function QuestionCard({ question, selected, revealed, onSelect, onConfirm, onNext }) {
  const shuffledOptions = useMemo(() => shuffleOptions(question.options), [question.id]);

  return (
    <article className="question-card">
      <div className="question-meta">
        <span>{question.category}</span>
        <span>Level {question.difficulty}</span>
      </div>
      {question.image && <img className="question-image" src={question.image} alt="" />}
      <h2>{question.prompt}</h2>
      <div className="answer-grid">
        {shuffledOptions.map((option) => {
          const isSelected = selected === option;
          const isAnswer = question.answer === option;
          const className = [
            "answer-button",
            isSelected ? "selected" : "",
            revealed && isAnswer ? "correct" : "",
            revealed && isSelected && !isAnswer ? "wrong" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              className={className}
              disabled={revealed}
              key={option}
              onClick={() => onSelect(option)}
            >
              {option}
              {revealed && isAnswer && <CheckCircle2 size={17} />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="answer-note">
          <strong>{selected === question.answer ? "정답입니다." : `정답은 ${question.answer}입니다.`}</strong>
          <p>{question.note}</p>
        </div>
      )}
      <div className="question-actions">
        <button className="primary-button" disabled={!selected} onClick={revealed ? onNext : onConfirm}>
          {revealed ? "다음 문제" : "정답 확인"}
          <ArrowRight size={18} />
        </button>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
