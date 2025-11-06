import type { DefaultPageProps } from './types'
import styles from './DefaultPage.module.css'

const imgFigmaGenerateSparklesAiIcon1 = "https://www.figma.com/api/mcp/asset/c34fb88e-b098-4e9b-8be1-de04cba04b39"
const imgIcon = "https://www.figma.com/api/mcp/asset/66eae187-95b2-40a3-9d2f-985e2563de63"
const imgIcon1 = "https://www.figma.com/api/mcp/asset/1d15af9a-e841-4ed2-9119-ce395596804b"
const img = "https://www.figma.com/api/mcp/asset/f3bbb5bc-b2e2-498f-845e-7c1b8cd98a4e"
const img1 = "https://www.figma.com/api/mcp/asset/516b8929-064e-42c2-90a2-ccb3585f201a"

function FigmaGenerateSparklesAiIcon({ className }: { className?: string }) {
  return (
    <div className={className} data-name="figma_generate_sparkles_ai_icon 1" data-node-id="11:262">
      <img alt="" className={styles.aiIcon} src={imgFigmaGenerateSparklesAiIcon1} />
    </div>
  )
}

function MoreHoriz({ className }: { className?: string }) {
  return (
    <div className={className} data-name="more_horiz" data-node-id="23:1997">
      <div className={styles.moreHorizIcon} data-name="icon" data-node-id="23:1998">
        <img alt="" className={styles.iconImg} src={imgIcon} />
      </div>
    </div>
  )
}

type CheckboxFieldProps = {
  className?: string
  hasDescription?: boolean
  description?: string
  label?: string
  state?: "Default"
  valueType?: "Unchecked"
}

function CheckboxField({ className, hasDescription = true, description = "Description", label = "Label" }: CheckboxFieldProps) {
  return (
    <div className={`${styles.checkboxField} ${className || ''}`} data-name="State=Default, Value Type=Unchecked" data-node-id="14:98">
      <div className={styles.checkboxRow} data-name="Checkbox and Label" data-node-id="14:110">
        <div className={styles.checkbox} data-name="Checkbox" data-node-id="14:111">
          <div className={styles.checkboxInner}></div>
        </div>
        <p className={styles.checkboxLabel} data-node-id="14:113">
          {label}
        </p>
      </div>
      {hasDescription && (
        <div className={styles.descriptionRow} data-name="Description Row" data-node-id="14:114">
          <div className={styles.spacer} data-name="Space" data-node-id="14:115"></div>
          <p className={styles.description} data-node-id="14:116">
            {description}
          </p>
        </div>
      )}
    </div>
  )
}

type SearchProps = {
  className?: string
}

function Search({ className }: SearchProps) {
  return (
    <div className={className} data-name="Size=16" data-node-id="6:73">
      <div className={styles.searchIcon} data-name="Icon" data-node-id="6:79">
        <img alt="" className={styles.iconImg} src={imgIcon1} />
      </div>
    </div>
  )
}

function Frame({ className }: { className?: string }) {
  return (
    <div className={className} data-node-id="5:10">
      <div className={styles.frameBg} data-node-id="3:3"></div>
      <p className={styles.frameTitle} data-node-id="5:8">
        Medical Necessity Documentation
      </p>
    </div>
  )
}

export default function DefaultPage({ onEvaluateClick, hideEvaluateButton }: DefaultPageProps & { hideEvaluateButton?: boolean }) {
  return (
    <div className={styles.pageContainer} data-name="Default" data-node-id="3:2">
      <div className={styles.borderBox1} data-node-id="3:7"></div>
      <div className={styles.borderBox2} data-node-id="13:55"></div>
      <Frame className={styles.frame} />
      <p className={styles.title} data-node-id="11:117">
        Evaluate documentation for Lumbar Spine MRI (CPT Code: 72148)
      </p>
      <p className={styles.dueDate} data-node-id="11:118">
        Due: 09/18/2025 (in 7 Days)
      </p>
      {!hideEvaluateButton && (
        <button 
          className={styles.evaluateButton} 
          data-name="Button" 
          data-node-id="12:43"
          onClick={onEvaluateClick}
        >
          <FigmaGenerateSparklesAiIcon className={styles.aiIconSmall} />
          <p data-node-id="I12:43;4185:3793">
            Evaluate using AI
          </p>
        </button>
      )}
      <div className={styles.navPillPending} data-name="Navigation Pill" data-node-id="12:93">
        <div className={styles.navPillContent} data-node-id="I12:93;7768:19965">
          <p>Pending</p>
        </div>
      </div>
      <div className={styles.navPillActive} data-name="Navigation Pill" data-node-id="13:56">
        <div className={styles.navPillContent} data-node-id="I13:56;524:5993">
          <p>CPT 72148</p>
        </div>
      </div>
      <div className={styles.navPillActive2} data-name="Navigation Pill" data-node-id="14:1373">
        <div className={styles.navPillContent} data-node-id="I14:1373;524:5993">
          <p>Patient Documentation</p>
        </div>
      </div>
      <div className={styles.documentLines}>
        {Array.from({ length: 26 }).map((_, i) => (
          <div key={i} className={styles.docLine} data-node-id={`12:${96 + i}`}></div>
        ))}
      </div>
      <div className={styles.searchContainer} data-name="Search" data-node-id="13:51">
        <p className={styles.searchPlaceholder} data-node-id="I13:51;2236:14997">
          Search
        </p>
        <Search className={styles.searchIconSmall} />
      </div>
      <div className={styles.checklistContainer} data-node-id="14:313">
        <p className={styles.sectionTitle} data-node-id="14:177">
          Medical Necessity Documentation (all of the following)
        </p>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2004">
          <CheckboxField 
            hasDescription={false} 
            label="Persistent lower back pain for >6 weeks despite conservative treatment" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2026">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2005">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2025">
          <CheckboxField 
            hasDescription={false} 
            label="Positive neurological signs" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcon} data-name="Search" data-node-id="23:2008">
            <img alt="" className={styles.iconImg} src={img} />
          </div>
          <MoreHoriz className={styles.moreIcon} />
        </div>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2041">
          <CheckboxField 
            hasDescription={false} 
            label="Worsening or unresolving symptoms" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2032">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2033">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <p className={styles.sectionTitle} data-node-id="14:181">
          Imaging Justification (all of the following)
        </p>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2051">
          <CheckboxField 
            hasDescription={false} 
            label="X-ray results must not provide adequate diagnostic information" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2042">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2043">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2061">
          <CheckboxField 
            hasDescription={false} 
            label="The MRI must be likely to change clinical management" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2052">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2053">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <p className={styles.sectionTitle} data-node-id="14:199">
          Specialist Referral (one of the following):
        </p>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2071">
          <CheckboxField 
            hasDescription={false} 
            label="An evaluation by a neurologist" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2062">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2063">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2081">
          <CheckboxField 
            hasDescription={false} 
            label="An evaluation by an orthopedist" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2072">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2073">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
        <div className={styles.checkboxRowWithActions} data-node-id="23:2091">
          <CheckboxField 
            hasDescription={false} 
            label="An evaluation by a pain management specialist" 
            className={styles.checkboxFieldFlex}
          />
          <div className={styles.actionIcons} data-node-id="23:2082">
            <div className={styles.actionIcon} data-name="Search" data-node-id="23:2083">
              <img alt="" className={styles.iconImg} src={img} />
            </div>
            <MoreHoriz className={styles.moreIcon} />
          </div>
        </div>
      </div>
      <div className={styles.actionButtons}>
        <button className={styles.actionButton} data-name="Button" data-node-id="14:1175">
          Approve
        </button>
        <button className={styles.actionButton} data-name="Button" data-node-id="14:1365">
          Reject
        </button>
        <button className={styles.actionButton} data-name="Button" data-node-id="14:1369">
          Request Documentation
        </button>
      </div>
      <div className={styles.notesContainer} data-name="Textarea Field" data-node-id="14:1358">
        <p className={styles.notesLabel} data-node-id="I14:1358;280:14974">
          Notes
        </p>
        <div className={styles.textarea} data-name="Textarea" data-node-id="I14:1358;565:15351">
          <div className={styles.textareaInner}>
            <p className={styles.textareaPlaceholder} data-node-id="I14:1358;565:15352">
              Enter Notes
            </p>
            <div className={styles.dragHandle} data-name="Drag" data-node-id="I14:1358;565:15353">
              <img alt="" className={styles.dragIcon} src={img1} />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.decisionLogBorder} data-node-id="14:216"></div>
      <div className={styles.decisionLogNavPill} data-name="Navigation Pill" data-node-id="14:1378">
        <div className={styles.navPillContent} data-node-id="I14:1378;524:5993">
          <p>Decision Log</p>
        </div>
      </div>
      <button className={styles.addNoteButton} data-name="Button" data-node-id="16:408">
        Add Note
      </button>
      <button className={styles.aiIconButton} data-name="Icon Button" data-node-id="16:469">
        <FigmaGenerateSparklesAiIcon className={styles.aiIconSmall} />
      </button>
    </div>
  )
}
