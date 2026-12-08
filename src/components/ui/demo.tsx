import { AviaryConveyorShowcase } from '@/components/ui/aviary-conveyor-showcase'
import { aviaryShowcaseItems } from '@/data/aviaryShowcase'

export function AviaryShowcaseDemo() {
  return (
    <AviaryConveyorShowcase
      items={aviaryShowcaseItems}
      eyebrow="Interactive Aviary Belt"
      title="Mutation & Lineage Conveyor"
      subtitle="Drag the belt, pause on any circular specimen plate, or click to inspect genetics and inquire directly via WhatsApp."
      whatsappNumber="8801737149420"
    />
  )
}

export default AviaryShowcaseDemo
