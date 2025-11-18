import React from 'react';

export interface Step {
  id: number;
  title: string;
  icon: React.ReactNode;
  description: string;
  details: string[];
  tip?: string;
  examplePrompt?: string;
}

export interface ComparisonRow {
  metric: string;
  traditional: string;
  neuro: string;
}