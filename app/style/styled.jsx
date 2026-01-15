import styled, { keyframes } from "styled-components";

export const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const DashboardContainer = styled.main`
  min-height: calc(100vh - 120px);
  color: #8B1E1E;
`;

export const HeroSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px 60px;
  text-align: center;
  animation: ${fadeInUp} 1s ease-out;
`;

export const DashboardTitle = styled.h1`
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1.1;
  margin: 0 auto 20px;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 200px;
    height: 4px;
    background: linear-gradient(90deg, transparent, #8B1E1E, transparent);
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
    
    &::after {
      width: 150px;
    }
  }
`;

export const DashboardSubtitle = styled.p`
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.5rem;
  max-width: 800px;
  margin: 30px auto;
  opacity: 0.9;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.2rem;
    padding: 0 15px;
  }
`;

export const FullWidthHeader = styled.div`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: linear-gradient(135deg, #8B1E1E 0%, #A52A2A 30%, #8B1E1E 100%);
  padding: 60px 0;
  margin-top: 40px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
  }
`;

export const SectionHeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  position: relative;
  z-index: 1;
  animation: ${fadeInUp} 0.8s ease-out;
`;

export const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  color: #ffffff;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  position: relative;

  @media (max-width: 768px) {
    font-size: 2.2rem;
    flex-direction: column;
    gap: 15px;
  }
`;

export const SectionSubtitle = styled.p`
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.4rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 0 15px;
  }
`;

export const BestSellerContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px 40px;
  animation: ${fadeInUp} 1s ease-out 0.3s both;
`;

export const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  row-gap: 24px;
  justify-items: center;
`;

export const CustomCardWrapper = styled.div`
  animation: ${fadeInUp} 0.8s ease-out;
  animation-delay: ${props => props.delay || '0s'};
  animation-fill-mode: both;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-10px);
  }
`;