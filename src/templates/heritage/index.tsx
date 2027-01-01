import TemplateContent from '../TemplateContent'
import type { TemplateProps } from '../types'

export default function Template(props: TemplateProps) {
  return <div className="template-content template-heritage"><TemplateContent {...props}/></div>
}
