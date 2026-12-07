import SupportContent from '@/src/component/SupportContent';
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
  title: "Support",
  description: "Questions about rates, products or getting set up?",
};

const SupportPage = () => {
  return (
    <SupportContent />
  )
}

export default SupportPage