import TemplateContent from '../TemplateContent'
import type { TemplateProps } from '../types'

// Replace this wrapper with a template-specific layout when the design library grows.
export default function Template(props: TemplateProps) {
  return <div className="template-content template-minimalist"><TemplateContent {...props}/></div>
}
