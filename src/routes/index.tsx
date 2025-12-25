import { Link, createFileRoute } from '@tanstack/react-router'
import cx from 'classnames'
import styles from './index.module.scss'

export const Route = createFileRoute('/')({
  component: App,
})

// 학습 데이터 정의 (Animation&Effect.md 기반)
const curriculumData = [
  {
    category: "기본 애니메이션 패턴",
    icon: "",
    items: [
      { 
        id: "day01", 
        title: "Transition & Transform", 
        desc: "Hover 효과, Scale, Rotate, Morphing 기초", 
        path: "/day01", 
        status: "done" // 완료됨
      },
      { 
        id: "day02", 
        title: "Keyframe Animation", 
        desc: "무한 루프, 로딩 스피너, Bouncing", 
        path: "/day02", 
        status: "todo" 
      },
      { 
        id: "day03", 
        title: "Stagger Animation", 
        desc: "순차적으로 등장하는 리스트 효과", 
        path: "/day03", 
        status: "todo" 
      },
    ]
  },
  {
    category: " UI & 인터랙션",
    icon: "",
    items: [
      { 
        id: "day04", 
        title: "Modal & Drawers", 
        desc: "부드럽게 열리는 모달과 사이드바", 
        path: "/day04", 
        status: "todo" 
      },
      { 
        id: "day05", 
        title: "Toast & Alerts", 
        desc: "사용자 피드백 알림 애니메이션", 
        path: "/day05", 
        status: "todo" 
      },
    ]
  },
  {
    category: " 고급 효과",
    icon: "",
    items: [
      { 
        id: "day06", 
        title: "Parallax Scroll", 
        desc: "스크롤에 따라 움직이는 배경 효과", 
        path: "/day06", 
        status: "todo" 
      },
      { 
        id: "day07", 
        title: "3D Flip Card", 
        desc: "Perspective를 활용한 카드 뒤집기", 
        path: "/day07", 
        status: "todo" 
      },
    ]
  }
];

function App() {
  return (
    <div className={styles.dashboard}>
      <header>
        <h1>Animation Effect Collection</h1>
        <p>CSS/SCSS로 구현하는 인터랙티브 웹 애니메이션 도감</p>
      </header>

      {curriculumData.map((section, idx) => (
        <section key={idx} className={styles.section}>
          <h3>
            <span>{section.icon}</span>
            {section.category}
          </h3>
          
          <div className={styles.grid}>
            {section.items.map((item) => {
              const isDone = item.status === 'done';
              
              // 완료된 항목은 Link, 아니면 div로 렌더링
              const CardContent = (
                <div className={cx(styles.card, isDone ? styles.active : styles.locked)}>
                  <span className={styles.tag}>
                    {isDone ? 'Day ' + item.id.replace('day', '') : 'Upcoming'}
                  </span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              );

              return isDone ? (
                // @ts-ignore (Link 타입 에러 방지용)
                <Link to={item.path} key={item.id} style={{ textDecoration: 'none' }}>
                  {CardContent}
                </Link>
              ) : (
                <div key={item.id}>{CardContent}</div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  )
}