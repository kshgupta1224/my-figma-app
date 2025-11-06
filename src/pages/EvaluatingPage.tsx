import type { EvaluatingPageProps } from './types'
import DefaultPage from './DefaultPage'
import styles from './EvaluatingPage.module.css'

const imgIcon1 = "https://www.figma.com/api/mcp/asset/371e17d0-b9f2-4f7f-a8c2-63f1d108ca17"

function ProgressIndicator() {
  return (
    <div className={styles.progressIndicator} data-name="Size=Regular" data-node-id="22:1368">
      <div className={styles.spinner} data-name="Spinner" data-node-id="22:1370">
        <div className={styles.spinnerBar} style={{ transform: 'rotate(135deg)', top: '9.93%', left: '57.07%', opacity: 0.87 }}></div>
        <div className={styles.spinnerBar} style={{ transform: 'rotate(90deg)', bottom: '43.33%', left: 0, right: '66.67%', top: '43.33%', opacity: 0.75 }}></div>
        <div className={styles.spinnerBar} style={{ transform: 'rotate(45deg)', top: '57.07%', left: '57.07%', opacity: 0.63 }}></div>
        <div className={styles.spinnerBar} style={{ bottom: 0, left: '43.33%', right: '43.33%', top: '66.67%', opacity: 0.51 }}></div>
        <div className={styles.spinnerBar} style={{ transform: 'rotate(135deg)', top: '57.07%', left: '9.92%', right: '57.08%', bottom: '9.93%', opacity: 0.39 }}></div>
        <div className={styles.spinnerBar} style={{ transform: 'rotate(90deg)', bottom: '43.33%', left: '66.67%', right: 0, top: '43.33%', opacity: 0.27 }}></div>
        <div className={styles.spinnerBar} style={{ transform: 'rotate(45deg)', top: '9.93%', left: '9.92%', right: '57.07%', bottom: '57.08%', opacity: 0.15 }}></div>
        <div className={styles.spinnerBar} style={{ bottom: '66.67%', left: '43.33%', right: '43.33%', top: 0 }}></div>
      </div>
    </div>
  )
}

function StopCircle({ onClick }: { onClick: () => void }) {
  return (
    <div className={styles.stopCircle} data-name="Size=20" data-node-id="23:1539" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className={styles.stopIcon} data-name="Icon" data-node-id="23:1545">
        <img alt="" className={styles.iconImg} src={imgIcon1} />
      </div>
    </div>
  )
}

export default function EvaluatingPage({ onStop }: EvaluatingPageProps) {
  // Show the same content as DefaultPage but with evaluating indicator
  return (
      <div className={styles.wrapper}>
      <DefaultPage onEvaluateClick={() => {}} hideEvaluateButton={true} />
      <div className={styles.evaluatingOverlay}>
        <ProgressIndicator />
        <p className={styles.evaluatingText} data-node-id="23:1531">
          Evaluating...
        </p>
        <StopCircle onClick={onStop} />
      </div>
    </div>
  )
}
