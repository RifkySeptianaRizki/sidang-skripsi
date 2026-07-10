import React, { useState } from 'react';
import Hero from './components/Hero';
import { MotionConfig } from 'framer-motion';

const PRINT_SEQUENCE = [
  { slide: 0 },
  { slide: 1 },
  { slide: 2, activeSlide2Accordion: 'rumusan' },
  { slide: 2, activeSlide2Accordion: 'tujuan' },
  { slide: 2, activeSlide2Accordion: 'manfaat' },
  { slide: 3, activeAccordion: 'konsep' },
  { slide: 3, activeAccordion: 'teori' },
  { slide: 3, activeAccordion: 'komponen' },
  { slide: 3, activeAccordion: 'gap' },
  { slide: 4 },
  { slide: 5, activeIdx: 0 },
  { slide: 5, activeIdx: 1 },
  { slide: 5, activeIdx: 2 },
  { slide: 5, activeIdx: 3 },
  { slide: 6 },
  { slide: 7 },
  { slide: 8 },
  { slide: 9, expanded: 'kesimpulan' },
  { slide: 9, expanded: 'saran' },
  { slide: 10 },
];

export default function App() {
  const [isPrinting, setIsPrinting] = useState(false);

  const handlePrintReq = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 1500);
  };

  if (isPrinting) {
    return (
      <MotionConfig transition={{ duration: 0 }}>
        <div className="flex flex-col bg-blue-100">
          {PRINT_SEQUENCE.map((config, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{
                pageBreakAfter: 'always',
                width: '1920px',
                height: '1080px',
                breakAfter: 'page',
              }}
            >
              <Hero printConfig={config} />
            </div>
          ))}
        </div>
      </MotionConfig>
    );
  }

  return (
    <>
      <Hero onPrintReq={handlePrintReq} />
    </>
  );
}
