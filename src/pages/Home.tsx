import photo from '../assets/증명사진.jpg';
const navItems = [
  { id: "introduction", label: "Introduction" },
  { id: "skillset", label: "SkillSet" },
  { id: "portfolio", label: "Portfolio" },
  { id: "awards", label: "Awards" },
  { id: "certification", label: "Certification" },
  { id: "contact", label: "Contact" },
]

const skillItems = [
  "Java & Spring Boot",
  "Spring Security (JWT / OAuth2)",
  "REST API & Domain Modeling",
  "RDBMS Modeling",
  "Transaction & Error Handling",
  "System Maintenance & Refactoring",
]

const toolItems = [
  "Git (GitHub / GitLab)",
  "Linux Server Environment",
  "Docker & Docker Compose",
  "Database Client Tools",
  "Postman",
  "Issue Tracking Tools",
]


const portfolioItems = [
  {
    title: "FillMe - 손톱을 활용한 영양제 추천 애플리케이션",
    summary:
      "관리자 페이지 구현을 담당했으며, 손톱 분석 과정에서 외부 업체가 제공한 손톱 분석 API를 연동해야 하는 요구사항이 있었습니다. API 명세서를 기반으로 데이터 포맷과 처리 흐름을 협의하며, 외부 업체와의 기술 협업을 통해 안정적인 연동을 구현한 경험이 있습니다.",
    description:
      "관리자 페이지에서 약사 관리자와 기업 회원 관리자 간 기능과 조회 범위가 달라, 동일 화면 내에서 권한별 데이터 분기와 혼동 방지에 중점을 두고 설계·구현했습니다. 권한 관리는 JWT와 Spring Security를 활용해 인증 필터 단계에서 검증하도록 구성하여, 역할별 접근 제어를 명확히 분리했습니다.",
  },
  {
    title: "식약처 연구관리시스템 유지보수",
    summary:
      "클라이언트로부터 전달받은 시스템 전반의 수정·개선 요청과 불편 사항을 검토한 뒤, 각 항목에 대해 조치 방안과 예상 소요 기간을 정리해 공유하는 역할을 수행했습니다. 이후 직접 개발을 통해 요구사항을 반영하고, 주 1회 배포 프로세스에 맞춰 배포 신청을 진행하며 지속적으로 수정 사항을 개선해 연구관리시스템이 안정적으로 운영될 수 있도록 적극적으로 대응했습니다.",
    description:
      "WAS로는 JEUS를 사용했으며, Admin Server를 통해 외부망 인스턴스를 2개로 분리해 운영했습니다. 보안 요구사항상 동일 계정의 중복 로그인을 제한해야 했기 때문에 Redis를 공유 저장소로 두고 로그인 세션 정보를 중앙에서 관리하도록 설계했습니다. 다만 브라우저 종료나 탭 종료와 같이 명시적인 로그아웃 요청이 발생하지 않는 경우에는 서버에서 즉시 이를 감지할 수 없는 구조적 한계가 있었고, 이를 인지한 후 세션 TTL 기반 만료 정책과 주기적인 세션 갱신 방식을 적용해 중복 로그인 제어와 사용자 경험 간의 균형을 맞추는 방향으로 개선했습니다.",
  },
  {
    title: "side",
    summary: "Problem-first summary line goes here.",
    description:
      "Short description placeholder. Focus on the decision point, why it was hard, and what changed after the choice.",
  },
]

const Home = () => {
  return (
    <div className="min-h-screen bg-[#f8f4ea] text-[#3b3a36]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row">
        <main className="print-full flex-1 px-6 py-12 md:px-10 md:py-16">
          <section id="introduction" className="border-b border-[#e2dccb] pb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#0b5f2a]">
              Introduction
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-[#2f2b27] md:text-5xl">
              안녕하세요. <br />3년차 개발자 신현우입니다.
            </h1>
            <div className="mt-6 space-y-3 text-base leading-relaxed text-[#6a6256]">
              <p>
                클라이언트와의 직접적인 커뮤니케이션을 바탕으로
                요구사항 분석부터 설계, 구현까지 전 과정을 경험해왔습니다.
              </p>
              <p>
                모호한 요구사항을 그대로 구현하기보다, 프로젝트에 주인 의식을 가지고 클라이언트와의 소통을 통해 의견을 제시하며 적극적인 커뮤니케이션을 통해
                프로젝트를 진행해왔습니다.
              </p>
              <p>
                현재는 공공기관 업무 시스템 유지보수를 담당하며,
                사용자 요청을 검토·반영해 실제 업무 흐름의 불편을 개선하는 데 집중하고 있습니다.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-[#d9d2c0] bg-white/70 px-6 py-5 text-xl font-semibold text-[#0b5f2a] shadow-sm">
              “유지보수성과 실제 사용자의 편의성 사이의 균형을 고려한 개발을 지향합니다.”
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-[#3b362f]">
                Overall Experiences
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6a6256]">
                공공 및 기업 환경에서 업무 시스템 개발과 유지보수를 수행하며,
                단순 기능 추가보다 운영 안정성과 사용성을 고려한 개선 작업을 지속해왔습니다.
                현업 사용자와의 협업을 통해 요구사항을 조율하고,
                실제 서비스 환경에서 문제를 줄이는 방향으로 시스템을 발전시키는 경험을 쌓아왔습니다.
              </p>
            </div>
          </section>

          <section id="skillset" className="border-b border-[#e2dccb] py-12">
            <h2 className="text-2xl font-semibold text-[#3b362f]">SkillSet</h2>
            <p className="mt-2 text-sm text-[#6a6256]">
              지금까지 프로젝트를 진행하며 실 사용 가능한 스킬들로 구성하였습니다.
            </p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0b5f2a]">
                  Focus Areas
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {skillItems.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d9d2c0] bg-white px-4 py-2 text-sm text-[#4a4337]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#0b5f2a]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0b5f2a]">
                  Tools
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {toolItems.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d9d2c0] bg-white px-4 py-2 text-sm text-[#4a4337]"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-[#0b5f2a]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="portfolio" className="border-b border-[#e2dccb] py-12">
            <h2 className="text-2xl font-semibold text-[#3b362f]">Portfolio</h2>
            <div className="mt-8 space-y-10">
              {portfolioItems.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-6 border-b border-[#e8e1cf] pb-10 last:border-b-0 last:pb-0 md:grid-cols-[220px_1fr]"
                >
                  <div className="aspect-[4/3] w-full rounded-2xl border border-[#d9d2c0] bg-gradient-to-br from-[#dfe7d0] via-white to-[#f3d9b8] shadow-sm">
                    <div className="flex h-full items-center justify-center text-sm font-semibold text-[#6a6256]">
                      Thumbnail
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#2f2b27]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-[#0b5f2a]">                      
                      {item.summary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#6a6256]">
                      <p className='font-bold text-[#3b362f]'>
                        문제 상황과 해결
                      </p>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="awards" className="border-b border-[#e2dccb] py-12">
            <h2 className="text-2xl font-semibold text-[#3b362f]">Education & Training</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#6a6256]">
              <li>2023.09 ~ 2024.03 자바 풀스택 개발자 양성 과정(800시간) 수료 - 청주그린아트컴퓨터학원</li>              
            </ul>
          </section>

          <section id="certification" className="border-b border-[#e2dccb] py-12">
            <h2 className="text-2xl font-semibold text-[#3b362f]">Certification</h2>
            <ul className="mt-4 space-y-2 text-sm text-[#6a6256]">
              <li>SQLD - 자격번호: SQLD-057012369 / 합격일자: 2025.06.27 (한국데이터산업진흥원)</li>
              <li>리눅스마스터2급 - 자격번호: LMS-2503-003195 / 합격일자: 2025.10.03 (한국정보통신진흥협회)</li>
            </ul>
          </section>

          <section id="contact" className="py-12">
            <h2 className="text-2xl font-semibold text-[#3b362f]">Contact</h2>
            <div className="mt-4 grid gap-2 text-sm text-[#6a6256]">
              <p>Phone: 010-4144-2554</p>
              <p>Email: foongdollmeng2@naver.com</p>
              <p>Github: https://github.com/Foongdoll</p>              
            </div>
          </section>
        </main>

        <aside className="w-full bg-[#0b5f2a] text-white lg:w-72">
          <div className="sticky top-0 flex h-auto flex-col items-center px-6 py-10 lg:h-screen">
            <img src={photo} className="h-50 w-50 rounded-full border-4 border-white/70 text-center text-sm font-semibold leading-[6.5rem] text-[#0b5f2a] shadow-md" />
            <p className="mt-5 text-lg font-semibold tracking-wide">Your Name</p>
            <p className="text-sm text-white/70">Backend Portfolio</p>

            <nav className="mt-8 w-full border-t border-white/15 text-sm uppercase tracking-[0.2em]">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block border-b border-white/15 px-6 py-4 text-center transition hover:bg-[#f8f4ea] hover:text-[#0b5f2a]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Home
