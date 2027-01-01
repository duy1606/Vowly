import TemplateContent from '../TemplateContent'
import type { TemplateProps } from '../types'

export default function Template(props: TemplateProps) {
  return <div className="template-content template-blue"><TemplateContent {...props}/></div>
}
