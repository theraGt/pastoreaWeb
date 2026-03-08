/**
 * plans.js
 * Data for the PricingSection plans.
 */
export const plans = [
  {
    tier: 'Ofrenda',
    price: '50',
    period: '/ mes - precio lanzamiento',
    desc: 'Para iglesias pequeñas o que quieran conocer la plataforma sin compromiso.',
    features: [
      { text: 'Hasta 50 miembros', included: true },
      { text: 'Calendario básico', included: true },
      { text: 'Registro de asistencia', included: true },
      { text: 'Muro de anuncios', included: true },
      { text: 'Módulo financiero', included: false, locked: true },
      { text: 'Reportes avanzados', included: false, locked: true }
    ],
    featured: false,
    btnText: 'Comenzar gratis',
    btnStyle: 'outline',
    delay: ''
  },
  {
    tier: 'Ofrenda',
    price: '200',
    period: '/ mes · La iglesia que ya da frutos',
    desc: 'La solución completa para la iglesia local que quiere orden total en sus operaciones.',
    features: [
      { text: 'Miembros ilimitados', included: true },
      { text: 'Privilegios + Confirmación Push', included: true },
      { text: 'Semáforo de asistencia', included: true, star: true },
      { text: 'Módulo de ofrendas/diezmos', included: true },
      { text: 'Escuela Dominical completa', included: true },
      { text: 'Reportes financieros automáticos', included: true, star: true }
    ],
    featured: true,
    btnText: 'Agenda tu demo →',
    btnStyle: 'gold',
    delay: 'fu-d1',
    guarantee: '✓ Primera semana gratis · Sin tarjeta de crédito'
  },
  {
    tier: 'Ofrenda',
    price: '400',
    period: '/ mes · Multi-congregación',
    desc: 'Para superintendentes y concilios que administran varias iglesias desde un solo panel.',
    features: [
      { text: 'Múltiples congregaciones', included: true },
      { text: 'Dashboard de concilio', included: true },
      { text: 'Reportes consolidados', included: true },
      { text: 'Todo del plan Cosecha', included: true },
      { text: 'Capacitación personalizada', included: true },
      { text: 'Soporte prioritario', included: true }
    ],
    featured: false,
    btnText: 'Contactar ventas',
    btnStyle: 'outline',
    delay: 'fu-d2'
  }
]

