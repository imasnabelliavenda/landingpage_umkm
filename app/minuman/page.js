"use client";

import { HeaderVariant, FooterVariant, CardVariant } from "lumishade-ui";
import styled from "styled-components";
import { Instagram, Phone, MapPinned } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const Main = styled.div`
background: #FAFAFA;
`;

const PageContainer = styled.div`
    padding: 48px 24px;
    max-width: 1200px;
    margin: 0 auto;
`;

const Section = styled.section`
  margin-bottom: 64px;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: #8b1e1e;
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  row-gap: 24px;
`;

export default function MinumanPage() {
  const pathname = usePathname();
  const router = useRouter();

  const active = pathname.replace("/", "");

  const NavItems = [
    { id: "beranda", label: "Beranda", href: "/" },
    { id: "makanan", label: "Makanan", href: "/makanan" },
    { id: "minuman", label: "Minuman", href: "/minuman" },
    { id: "camilan", label: "Camilan", href: "/camilan" },
  ];

  return (
    <Main>
      <HeaderVariant
        variant="burger"
        theme="red"
        logo="SWNA"
        navItems={NavItems}
        showSearch={false}
        sidebarProps={{
          navItems: NavItems,
          activeItem: active,
          onSelect: (id) => {
            const target = NavItems.find(item => item.id === id);
            if (target) router.push(target.href);
          }
        }}
      />

      <PageContainer>
        <Section>
          <SectionTitle>🥤 Minuman</SectionTitle>
          <MenuGrid>
            <CardVariant
              variant="interactive"
              theme="red"
              title="Es Teh Manis"
              desc="Rp. 5.000"
              image="/images/es-teh.jpg"
              extra="Es teh segar dengan rasa manis pas, cocok buat nemenin mie pedas level berapa pun."
            />
    
            <CardVariant
              variant="interactive"
              theme="red"
              title="Es Jeruk"
              desc="Rp. 5.000"
              image="/images/es-jeruk.jpg"
              extra="Jeruk peras segar dengan perpaduan manis dan asam yang seimbang, bikin tenggorokan langsung adem."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Lemon Tea"
              desc="Rp. 5.000"
              image="/images/lemon-tea.jpg"
              extra="Teh dingin dengan perasan lemon segar, ringan dan cocok buat netralin rasa pedas."
            />
        
            <CardVariant
              variant="interactive"
              theme="red"
              title="Pop Ice"
              desc="Rp. 5.000"
              image="/images/pop.jpg"
              extra="Tersedia rasa strawberry, chocolate, durian, alpukat, mangga, taro."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Melon Squash"
              desc="Rp. 10.000"
              image="/images/melon.jpg"
              extra="Minuman segar rasa melon dengan sensasi manis dan dingin, cocok diminum kapan saja."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Strawberry Squash"
              desc="Rp. 10.000"
              image="/images/straw.jpg"
              extra="Rasa strawberry manis segar dengan tampilan cerah, favorit buat yang suka minuman ringan."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Rainbow Squash"
              desc="Rp. 10.000"
              image="/images/rainbow.jpg"
              extra="Perpaduan beberapa rasa buah dengan tampilan warna-warni yang segar dan unik."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Orange Squash"
              desc="Rp. 10.000"
              image="/images/orange.jpg"
              extra="Squash jeruk segar dengan rasa asam-manis yang seimbang dan menyegarkan."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Blue blood"
              desc="Rp. 10.000"
              image="/images/blue.jpg"
              extra="Susu dingin segar, cocok untuk menetralkan rasa pedas."
            />

            <CardVariant
              variant="interactive"
              theme="red"
              title="Chocolate"
              desc="Rp. 10.000"
              image="/images/coklat.jpg"
              extra="Minuman cokelat dingin dengan rasa creamy dan manis, cocok buat yang nggak terlalu suka asam."
            />
          </MenuGrid>
        </Section>
      </PageContainer>

      <FooterVariant
        variant="wave"
        theme="red"
        logo="SWNA"
        socials={[
          { name: "Instagram", href: "https://www.instagram.com/swna_mietime?igsh=MXMwYW5jdmVyc2g3NQ==", icon: <Instagram /> },
          { name: "Kontak", href: "https://wa.me/+6285157053441", icon: <Phone /> },
          { name: "Lokasi", href: "https://maps.app.goo.gl/GS5PaStPK7JMfLY6A", icon: <MapPinned /> },
        ]}
        copyText="© 2025 SWNA MieTime"
      />
    </Main>
  );
}
