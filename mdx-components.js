import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import StepSlider from './components/StepSlider'
import Roadmap from './components/Roadmap'
import DevPartners from './components/DevPartners'
import VersionCards from './components/VersionCards'   // ① 이 줄 추가
import IconHistory from './components/IconHistory'
import LinkCard from './components/LinkCard'

const docsComponents = getDocsMDXComponents()

export function useMDXComponents(components) {
  return {
    ...docsComponents,
    StepSlider,
    Roadmap,
    DevPartners,
    VersionCards,   // ② 이 줄 추가 (뒤에 쉼표 꼭!)
    IconHistory,
    LinkCard,
    ...components
  }
}