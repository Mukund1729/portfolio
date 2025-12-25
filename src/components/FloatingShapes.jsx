import React from 'react';
import { motion } from 'framer-motion';

// Small, reusable floating shapes for premium depth without heavy 3D.
const FloatingShapes = () => (
  <div aria-hidden style={{position:'absolute',inset:0,zIndex:0,pointerEvents:'none'}}>
    <motion.div className="floating-shape" style={{width:160,height:160,left:'5%',top:20,background:'linear-gradient(135deg, rgba(6,182,212,0.16), rgba(91,123,255,0.12))'}}
      animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />

    <motion.div className="floating-shape" style={{width:220,height:220,right:'6%',top:40,background:'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(91,123,255,0.10))'}}
      animate={{ y: [0, -12, 0], rotate: [0, -6, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />

    <motion.div className="floating-shape" style={{width:110,height:110,left:'40%',top:10,background:'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(139,92,246,0.08))'}}
      animate={{ y: [0, -10, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />
  </div>
);

export default FloatingShapes;
