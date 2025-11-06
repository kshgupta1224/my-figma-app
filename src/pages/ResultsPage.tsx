import type { ResultsPageProps } from './types'
import styles from './ResultsPage.module.css'

// Image assets
const imgFigmaGenerateSparklesAiIcon1 = "https://www.figma.com/api/mcp/asset/b5db6de9-8200-4678-af05-49395bae814f"
const imgIcon1 = "https://www.figma.com/api/mcp/asset/7f108316-c3a2-4e0e-b586-13cb3a83af3c"
const imgIcon2 = "https://www.figma.com/api/mcp/asset/cbc8e640-1529-43ba-8fb3-580574a3b524"
const imgIcon3 = "https://www.figma.com/api/mcp/asset/6fcdefd0-5500-463c-b0d4-1dbbb89a7bd9"
const img = "https://www.figma.com/api/mcp/asset/96dcfd16-a673-4897-883d-53a56017f6fc"
const imgIcon6 = "https://www.figma.com/api/mcp/asset/d8133880-31d9-4a0d-b54c-a7a04e74e12a"

function FigmaGenerateSparklesAiIcon({ className }: { className?: string }) {
  return (
    <div className={className} data-name="figma_generate_sparkles_ai_icon 1" data-node-id="11:262">
      <img alt="" className={styles.aiIcon} src={imgFigmaGenerateSparklesAiIcon1} />
    </div>
  )
}

function Frame() {
  return (
    <div className={styles.frame} data-node-id="5:10">
      <div className={styles.frameBg} data-node-id="3:3"></div>
      <p className={styles.frameTitle} data-node-id="5:8">
        Medical Necessity Documentation
      </p>
    </div>
  )
}

type CheckboxFieldProps = {
  checked?: boolean
  label: string
  description?: string
  className?: string
}

function CheckboxField({ checked = false, label, description, className }: CheckboxFieldProps) {
  return (
    <div className={`${styles.checkboxField} ${className || ''}`}>
      <div className={styles.checkboxRow}>
        <div className={`${styles.checkbox} ${checked ? styles.checkboxChecked : ''}`}>
          {checked && <div className={styles.checkIcon}><img alt="" src={img} /></div>}
        </div>
        <p className={styles.checkboxLabel}>{label}</p>
      </div>
      {description && (
        <div className={styles.descriptionRow}>
          <div className={styles.spacer}></div>
          <p className={styles.description}>{description}</p>
        </div>
      )}
    </div>
  )
}

function Search() {
  return (
    <div className={styles.searchIcon}>
      <img alt="" className={styles.iconImg} src={imgIcon6} />
    </div>
  )
}

export default function ResultsPage({}: ResultsPageProps) {
  return (
    <div className={styles.pageContainer} data-name="AI Evaluation - 2" data-node-id="28:2808">
      <div className={styles.borderBox1} data-node-id="28:2809"></div>
      <div className={styles.borderBox2} data-node-id="28:2810"></div>
      <Frame />
      <p className={styles.title} data-node-id="28:2812">
        Evaluate documentation for Lumbar Spine MRI (CPT Code: 72148)
      </p>
      <p className={styles.dueDate} data-node-id="28:2813">
        Due: 09/18/2025 (in 7 Days)
      </p>
      <button className={styles.evaluateManuallyButton} data-name="Button" data-node-id="28:2814">
        Evaluate Manually
      </button>
      <div className={styles.navPillPending} data-name="Navigation Pill" data-node-id="28:2815">
        <p>Pending</p>
      </div>
      <div className={styles.navPillActive} data-name="Navigation Pill" data-node-id="28:2816">
        <p>CPT 72148</p>
      </div>
      <div className={styles.navPillActive2} data-name="Navigation Pill" data-node-id="28:2817">
        <p>Patient Documentation</p>
      </div>
      
      {/* Document lines with colored progress bars */}
      <div className={styles.documentLines} data-node-id="28:2818">
        {Array.from({ length: 26 }).map((_, i) => {
          let className = styles.docLine
          // Calculate line index (accounting for gap)
          const lineTop = i * 29 // 14px height + 15px gap
          
          // Orange bars at specific positions
          if (lineTop === 88) className = `${styles.docLine} ${styles.docLineOrange}` // line 13 (index 13)
          // Mint bars at specific positions
          if (lineTop === 173 || lineTop === 203 || lineTop === 232 || lineTop === 261) {
            className = `${styles.docLine} ${styles.docLineMint}`
          }
          
          return <div key={i} className={className}></div>
        })}
        {/* Overlay colored bars at exact positions */}
        <div className={styles.progressBarOrange1}></div>
        <div className={styles.progressBarOrange2}></div>
        <div className={styles.progressBarMint1}></div>
        <div className={styles.progressBarMint2}></div>
        <div className={styles.progressBarMint3}></div>
        <div className={styles.progressBarMint4}></div>
      </div>
      
      <div className={styles.searchContainer} data-name="Search" data-node-id="28:2849">
        <p className={styles.searchPlaceholder}>Search</p>
        <Search />
      </div>
      
      <div className={styles.checklistContainer} data-node-id="28:2850">
        <p className={styles.sectionTitle}>Medical Necessity Documentation (all of the following)</p>
        <CheckboxField 
          checked={true}
          label="Persistent lower back pain for >6 weeks despite conservative treatment"
          description="[Source 1]"
        />
        <CheckboxField 
          checked={false}
          label="Positive neurological signs"
          description="[Source 1] [Source 2]"
        />
        <CheckboxField 
          checked={true}
          label="Worsening or unresolving symptoms"
          description="[Source 1] [Source 2]"
        />
        <p className={styles.sectionTitle}>Imaging Justification (all of the following)</p>
        <CheckboxField 
          checked={true}
          label="X-ray results must not provide adequate diagnostic information"
          description="[Source 1] [Source 2]"
        />
        <CheckboxField 
          checked={false}
          label="The MRI must be likely to change clinical management"
          description="[Source 1] [Source 2]"
        />
        <p className={styles.sectionTitle}>Specialist Referral (one of the following):</p>
        <CheckboxField 
          checked={false}
          label="An evaluation by a neurologist"
          description="Missing Referral"
        />
      </div>
      
      <div className={styles.actionButtons}>
        <button className={styles.actionButton}>Approve</button>
        <button className={styles.actionButton}>Reject</button>
        <button className={styles.actionButton}>Request Documentation</button>
      </div>
      
      <div className={styles.decisionLogBorder} data-node-id="28:2864"></div>
      <div className={styles.decisionLogNavPill} data-name="Navigation Pill" data-node-id="28:2865">
        <p>Decision Log</p>
      </div>
      
      <div className={styles.aiDisclaimer}>
        <FigmaGenerateSparklesAiIcon className={styles.aiIconSmall} />
        <p className={styles.aiDisclaimerText}>
          This AI-generated summary is for decision support only; final review and determination must be made by the licensed medical reviewer.
        </p>
      </div>
      
      <div className={styles.aiEvaluationText} data-node-id="28:3178">
        <p className={styles.evalSection}>Clinical Criteria (Partially Met):</p>
        <ul>
          <li>Progress notes confirm persistent lower back pain for ~8 weeks.</li>
          <li>Documentation shows NSAID use but no record of structured physical therapy or other conservative treatments.</li>
          <li>No neurological findings (e.g., sciatica, numbness, weakness) documented.</li>
        </ul>
        <p className={styles.evalSection}>Imaging Criteria (Partially Met):</p>
        <ul>
          <li>Prior X-ray (05/01) included; radiologist noted "mild degenerative changes," but no indication that MRI would change treatment course is documented.</li>
        </ul>
        <p className={styles.evalSection}>Specialist Referral (Not Met):</p>
        <ul>
          <li>No evidence of neurology, orthopedics, or pain management referral in records.</li>
        </ul>
        <p className={styles.evalSection}>AI Assessment:</p>
        <p className={styles.evalBold}>The request lacks sufficient documentation to determine full medical necessity. Missing items include evidence of failed conservative therapy, specialist evaluation, and justification of how MRI results would alter management.</p>
        <p className={styles.evalSection}>Recommendation:</p>
        <p className={styles.evalBold}>⏳ Request Additional Information</p>
        <p className={styles.evalSection}>Reviewer Notes <span className={styles.editLink}>[edit]</span>:</p>
        <ul>
          <li>"Requesting additional clinical documentation before determination. Please provide: (1) notes on physical therapy or other conservative treatments, (2) any neurological exam findings if present, and (3) specialist consultation notes."</li>
        </ul>
        <p className={styles.evalSection}>Confidence Score:</p>
      </div>
      
      <div className={styles.confidenceScore} data-node-id="28:2868">
        <div className={styles.confidenceBars}>
          {Array.from({ length: 11 }).map((_, i) => (
            <div 
              key={i} 
              className={`${styles.confidenceBar} ${i < 6 ? styles.confidenceBarFilled : styles.confidenceBarEmpty}`}
            ></div>
          ))}
          <p className={styles.confidencePercent}>62%</p>
        </div>
        <div className={styles.confidenceIcons}>
          <div className={styles.confidenceIcon}><img alt="" src={imgIcon3} /></div>
          <div className={styles.confidenceIcon}><img alt="" src={imgIcon2} /></div>
          <div className={styles.confidenceIcon}><img alt="" src={imgIcon1} /></div>
        </div>
      </div>
    </div>
  )
}
