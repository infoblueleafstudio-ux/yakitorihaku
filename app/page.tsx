import { Header } from '@/components/layout/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { ConceptSection } from '@/components/sections/ConceptSection';
import { ProcessSection } from '@/components/sections/process/ProcessSection';
import { CourseSection } from '@/components/sections/CourseSection';
import { MenuSection } from '@/components/sections/MenuSection';
import { SceneSection } from '@/components/sections/SceneSection';
import { SpaceSection } from '@/components/sections/SpaceSection';
import { AccessSection } from '@/components/sections/AccessSection';
import ClosingSection from '@/components/sections/ClosingSection';

/**
 * 構成の意図（来店までの心理の流れ）
 * Hero（惹きつける）→ 想い・こだわり（信頼）→ 一本ができるまで（体験）→ コース（価格の安心）
 * → おすすめの串（食べたい）→ シーン（自分ごと化）→ 空間（雰囲気の確認）
 * → アクセス（迷わない）→ 予約（最後のひと押し）
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-onyx">
      <Header />
      <HeroSection />
      <ConceptSection />
      <ProcessSection />
      <CourseSection />
      <MenuSection />
      <SceneSection />
      <SpaceSection />
      <AccessSection />
      <ClosingSection />
    </main>
  );
}
