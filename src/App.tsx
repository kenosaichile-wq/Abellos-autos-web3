/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  CheckCircle2, 
  Award, 
  Car, 
  Banknote, 
  Headset,
  Share2,
  Globe,
  Plus,
  Minus,
  Info
} from "lucide-react";

const vehicles = [
  {
    name: "Mitsubishi L200 4x4 (2022)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ujB2QQ-3iU43hjHikO0W4RlifUE682RpYzzyOKMYuaxSuaXCwltkBBf79YStP4GC_YF_5R6NrlryzozHAlY5JmE9ge72lPY0rRAFvJSNONjzrcjsEbJ9e76doOrRGmbDvgCLjZtduJgR43BPH42R_ipQRLB2aitR9ONFfnk2kcE4RkTPN6evkAWTieNxTZ9ZMkq0aESccvu5J30A7jBkd9fp5q6v-I4IxKPEHzvLlN932qhN1h2uoExL2tBB7S-gjPCSJHy7b0ke0c",
  },
  {
    name: "Maxus T60 4x4 (2019)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugCUQOwqjtrSnie8orjCDpUM5KpRSxcebMrv9OCf79a1vgylHW5Xx7hUyUy2YD1sJ7bFCi-XGH_4xm-E4Lp6kjruD3MivdS2MXR9ChcvHfIbJ7xNWWECfT8lOygGqq8VqiQz1PddeT18L4URJzViityhLOEpbpGGUtNND73auvbdzFIbt1lyJglqQriD7t_Uu5GA4x9OKifaAR_hTMqxVtonUUEARcrKDhY54Beuz6hgx2ldklqXgZ_FtoEfJREPERk_fIQyxDX9Qg",
  },
  {
    name: "MG GT (2023)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugCfKgKYY7RGrLhWwiDXEI-5WhTliPhUQaRGKlB0JBwE2tgpwohDg7vq43dHs3tJbZkBd_mcVJcXP2oE37oTWU_lK5MyR1kyRpsCe6Mz9Yg5abFuHXr1ZscplxKc-Zc6TC5DhPmnIAcvYpZv6QHif6fVR3RMjD6OK5OJzlpDHBXVdq63S3cV7SJsHoMm2of0bPEqRyh8e97uIIrTVhF2_N_Qt9psslaK_Kz_It6NRt3l89p9C9N2VAGMUwqrlOn93X_nH1JoeJUaEg",
  },
  {
    name: "MG ONE (2023)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uhqLcr36C-iEexWTbqgk57JpHcosUbAE7-OLUwrjrQzycoupXRWnGWeYDGqbPU4kpiS7i4d2j5CX9a8g-bDInExW6bXCuvUVM81QcSzsjrh_tRzL884bB3WP7ij18vhffpqYrFtbS-XKs0RSKCZu_qRruDFGi3T69IFnx-FND5wk2FvZPLjb82J4s8MJcsq32TFQARtskQ5B7c0MCF19IPLjqeJ4HPmKpuCiu7qG9wO2BjFfDRe3fvyl24GYh4_XaR2tCWQQiYVLP4",
  },
  {
    name: "Land Rover Freelander (2012)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uhitqnHPNc6E8g28r1lA1zgv9WjDGYRentuGLPa1Hn2KDqDLP_so4A_z3viRAR9qjS3PZ5lBZEwMsvPEQ8dR6Av-o36WMchRZC51SHKSkxOv9PGqGtofNb88dWCYv34VwtMwvEgUbjb_hN63EvSVu5WhhDBekLTV5b48RRLssGC2kZVhdkvLNJkTnvDgGsaqSyxgAJ_qNa3BkFk752yMRX8X-ZjWMgxMtjQA_jZPBTi4GL5sBQ-zkAnBNx9a7220My9AIrwpvBjS8o",
  },
  {
    name: "Nissan Navara (2021)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0ugnPu8eIv-4Qb800NXZAhDshc5UzOlIMJoY9LupHCO4p0FLURBCHOfUiF5AD9NSs2_j8HpDe5gzhAVrPdRT6nXVt1Bt5lNvOIJIBkIN2wKBao8vNX2-_v9SlJH_mt1mkc7_fU3swzoM6p9EDipZxCKYGh3OGqj4AFHsGj37rD5yw0pUQ7Pq_9tNrJ6bM9EOCSrTIN6nfW3YfVq9opwvfZsnsjn0gEY82Kl52bsHcEucfJrcdS4Jmv9ZqDJt7EP6KPrp7vG1K4ixU7A",
  },
  {
    name: "Peugeot 208 (2024)",
    image: "https://lh3.googleusercontent.com/aida/ADBb0uj7qS8BP2Y4SrModNN4egfs5e-eDKhhp9-hU0JJBQwO60zsEF7flU2hhRHy7ncg4u6ClTn8SCi7Fl19HJmQw3coE2BjXdpGhiKgwXgAvjPb4qJ2N9mxAgO91ZrUT7wUTXPwnexoRax9p4qNjfDGYwXenJEH-D08MpEWb5kuDBAsu6GScYZH59cjvAhiGw6oViAoTtd5hzS9olrE3W9XruuCzZ3guynXpJUtsiGHrhm38wE5lkvjaOip8Vj9AEnmrjZoZ8iAGZuT7Fk",
  },
];

const logoUrl = "https://lh3.googleusercontent.com/aida/ADBb0ugnUOCEqEPfOslh6dAMcG1qCRPeFnysuJS_lGPi_w5TLwggmqWvSuQogoDbctcpnxk25D2s1PC1pC153AaHfImtMrBwKmLTeOZKWpjzONSnr-za83fqUvLDZPtdvLn3YrZZs1pP0-Ywf7oAeEIONMdld8NXiU7joMuCOLA8CQnrghTrrlJzmKAXJnJhC-hppZOXo9KzriIKlfJjKxdZmncwGcsNMvxCq9HVODV_JzABQGPtlMKK8BHG6W_7W-MNLJmm5Qy-4-GopyM";

export default function App() {
  const [price, setPrice] = useState(15000000);
  const [pie, setPie] = useState(3000000);
  const [cuotas, setCuotas] = useState(36);
  const [cuotaMensual, setCuotaMensual] = useState(0);

  useEffect(() => {
    const montoFinanciar = price - pie;
    const tasaMensual = 0.015; // 1.5% mensual aproximado
    if (montoFinanciar > 0) {
      const cuota = (montoFinanciar * tasaMensual) / (1 - Math.pow(1 + tasaMensual, -cuotas));
      setCuotaMensual(Math.round(cuota));
    } else {
      setCuotaMensual(0);
    }
  }, [price, pie, cuotas]);

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/5 font-headline tracking-tight">
        <div className="flex justify-between items-center px-6 md:px-12 max-w-screen-2xl mx-auto py-3">
          <div className="flex items-center">
            <img 
              src={logoUrl} 
              alt="Abello.autos Logo" 
              className="h-28 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: "nosotros", es: "Nosotros" },
              { id: "inventario", es: "Inventario" },
              { id: "exhibicion", es: "Exhibición" },
              { id: "financiamiento", es: "Financiamiento" },
              { id: "vender", es: "Vender" }
            ].map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">
                {item.es}
              </a>
            ))}
          </div>
          <div>
            <button className="bg-primary text-surface px-6 py-2 rounded-md font-bold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/10">
              Agendar Test Drive
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida/ADBb0ujBmwg4NlmnTob7umvWB2xQ_84AikQ3wq-2UYkOYRhOE6kSmeRNGze9ttqHvEWTZKPArH_8E76Frwy0kjT5pCHXAc-6NxN1etecRCoQo0inVv09cYuDkRRqSuFVI3logPFcyanjf4i_e_sqJtQXwaQLAjQAjeP8NegoeXR0dt98UJu1JeF9ZcHNW1EUr80YzHcIRzmql-Y1XA7jCUHFgHZiSDAXLV7wyJU1dSv1WFAL8R29cKepWK29CQYWJk_yy96EKk8EQPSnQ20=s2048" 
            alt="Hero Car Background" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-bold tracking-[0.3em] text-primary mb-4 uppercase">
              Excelencia Automotriz
            </span>
            <h1 className="text-5xl md:text-8xl font-headline font-bold leading-[1.1] tracking-tighter text-slate-50 mb-6">
              Tu próximo <br />
              <span className="text-primary text-glow">vehículo</span> te espera
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant font-light mb-10 max-w-xl leading-relaxed">
              Elevamos el estándar de confianza y calidad en Los Cerrillos. Encuentra la ingeniería perfecta para tu estilo de vida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary text-surface px-10 py-4 rounded-md font-bold text-lg hover:brightness-110 transition-all">
                Ver catálogo
              </button>
              <button className="bg-surface-container-high text-primary px-10 py-4 rounded-md font-bold text-lg hover:bg-surface-container transition-all">
                Saber más
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/56965580512" 
          className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <svg fill="currentColor" height="32" viewBox="0 0 24 24" width="32" xmlns="http://www.w3.org/2000/svg">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.405.836 3.133 1.282 4.89 1.283 5.463 0 9.897-4.437 9.9-9.9.001-2.646-1.03-5.131-2.906-7.01-1.875-1.879-4.361-2.912-7.01-2.912-5.462 0-9.893 4.43-9.893 9.893 0 1.817.492 3.593 1.422 5.148l-1.02 3.723 3.811-.998zm11.367-4.127c-.31-.156-1.834-.905-2.112-1.006-.277-.101-.48-.151-.68.151-.202.302-.782 1.006-.958 1.208-.176.202-.353.227-.663.071-.31-.156-1.311-.483-2.498-1.541-.924-.825-1.547-1.844-1.728-2.146-.181-.302-.019-.465.136-.62.14-.139.31-.362.466-.544.156-.181.208-.312.312-.52.103-.207.051-.388-.026-.54-.077-.152-.68-1.639-.933-2.248-.245-.595-.494-.515-.68-.525-.176-.01-.378-.012-.581-.012-.202 0-.53.076-.807.378-.277.302-1.058 1.033-1.058 2.518 0 1.485 1.084 2.918 1.235 3.12.151.202 2.133 3.256 5.167 4.565.72.311 1.282.497 1.721.637.724.23 1.383.197 1.903.12.58-.087 1.834-.749 2.087-1.472.253-.723.253-1.343.176-1.471-.076-.128-.277-.202-.587-.358z"></path>
          </svg>
        </a>
      </section>

      {/* Social Proof Banner */}
      <section className="w-full bg-surface-container-high py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <span className="text-5xl font-headline font-bold text-primary">+5.000</span>
            <p className="text-xl font-headline font-medium text-slate-50 leading-tight">
              clientes satisfechos <br />nos respaldan
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-xs font-bold tracking-widest uppercase">Garantía Total</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-primary w-5 h-5" />
              <span className="text-xs font-bold tracking-widest uppercase">Calidad Certificada</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="nosotros" className="py-24 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="flex items-center justify-center p-12 bg-surface-container-low rounded-2xl aspect-video">
              <img 
                src={logoUrl} 
                alt="Abello Autos Logo Large" 
                className="w-full max-w-md h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <h2 className="text-4xl font-headline font-bold mb-8 kinetic-border pb-4">Sobre Abello.autos</h2>
            <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
              <p>
                Somos especialistas en la comercialización de vehículos diseñados para el rendimiento y la eficiencia. Desde elegantes sedanes hasta robustos furgones y vehículos comerciales ligeros.
              </p>
              <p>
                Nuestra misión es proporcionar soluciones de movilidad con la precisión que exige el mercado actual, brindando un servicio técnico y comercial de primera categoría en el corazón de Santiago.
              </p>
              <div className="flex items-start gap-4 p-6 bg-surface-container-low rounded-xl border border-white/5">
                <MapPin className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <p className="font-bold text-slate-50">Encuéntranos en:</p>
                  <p className="text-sm">Av. Américo Vespucio 2901, Los Cerrillos, Santiago.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vehicle Catalog */}
      <section id="inventario" className="py-24 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">Nuestro Catálogo</h2>
              <p className="text-on-surface-variant max-w-xl">Explora nuestra selección curada de vehículos listos para la acción.</p>
            </div>
            <div className="flex gap-2">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider border border-primary/20">
                Disponibilidad Inmediata
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {vehicles.map((car, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-surface-container group cursor-pointer rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-primary/30 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={car.image} 
                    alt={car.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-headline font-bold mb-6 line-clamp-2">{car.name}</h3>
                  <div className="mt-auto">
                    <button className="w-full py-3 border border-white/10 text-primary font-bold hover:bg-primary hover:text-surface transition-all duration-300 rounded-lg text-sm">
                      Consultar
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us / Sell */}
      <section id="vender" className="py-24 px-6 md:px-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-headline font-bold mb-4 italic tracking-tighter">¿Por qué elegirnos?</h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: <Car className="w-8 h-8" />, 
                title: "Amplia variedad", 
                desc: "Contamos con un stock diversificado para satisfacer todas tus necesidades de transporte." 
              },
              { 
                icon: <Banknote className="w-8 h-8" />, 
                title: "Financiamiento disponible", 
                desc: "Gestión ágil de créditos automotrices con las mejores tasas del mercado." 
              },
              { 
                icon: <Headset className="w-8 h-8" />, 
                title: "Atención personalizada", 
                desc: "Expertos dedicados a guiarte en cada paso de tu compra o renovación." 
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-10 bg-surface-container-high rounded-2xl text-center border border-white/5 hover:border-primary/30 transition-all duration-500 group"
              >
                <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-surface transition-all duration-500 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">{feature.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credit Simulator Section */}
      <section id="financiamiento" className="py-24 px-6 md:px-12 bg-surface-container-high">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-headline font-bold mb-6">Simulador de <span className="text-primary italic">Crédito</span></h2>
              <p className="text-on-surface-variant text-lg mb-8">
                Obtén una estimación rápida de tus cuotas mensuales. Trabajamos con las principales entidades financieras para brindarte la mejor tasa.
              </p>
              
              <div className="space-y-10 bg-surface p-10 rounded-3xl border border-white/5 shadow-inner">
                {/* Valor del Vehículo */}
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Valor del Vehículo</label>
                    <span className="text-2xl font-headline font-bold text-primary">${price.toLocaleString('es-CL')}</span>
                  </div>
                  <div className="relative flex items-center gap-4">
                    <button 
                      onClick={() => setPrice(Math.max(5000000, price - 500000))}
                      className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-surface transition-all shrink-0"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="relative flex-grow h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
                        style={{ width: `${((price - 5000000) / (50000000 - 5000000)) * 100}%` }}
                      />
                      <input 
                        type="range" 
                        min="5000000" 
                        max="50000000" 
                        step="500000"
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                    </div>
                    <button 
                      onClick={() => setPrice(Math.min(50000000, price + 500000))}
                      className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-surface transition-all shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Pie / Enganche */}
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Pie (Enganche)</label>
                    <div className="text-right">
                      <span className="text-2xl font-headline font-bold text-primary">${pie.toLocaleString('es-CL')}</span>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mt-1">
                        {Math.round((pie / price) * 100)}% del valor total
                      </p>
                    </div>
                  </div>
                  <div className="relative flex items-center gap-4">
                    <button 
                      onClick={() => setPie(Math.max(0, pie - 100000))}
                      className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-surface transition-all shrink-0"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="relative flex-grow h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
                        style={{ width: `${(pie / (price * 0.5)) * 100}%` }}
                      />
                      <input 
                        type="range" 
                        min="0" 
                        max={price * 0.5} 
                        step="100000"
                        value={pie}
                        onChange={(e) => setPie(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                    </div>
                    <button 
                      onClick={() => setPie(Math.min(price * 0.5, pie + 100000))}
                      className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-surface transition-all shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Plazo */}
                <div className="space-y-6">
                  <label className="block text-sm font-bold uppercase tracking-widest text-slate-500">Plazo del Crédito</label>
                  <div className="grid grid-cols-5 gap-3">
                    {[12, 24, 36, 48, 60].map((val) => (
                      <button 
                        key={val}
                        onClick={() => setCuotas(val)}
                        className={`py-4 rounded-xl font-bold transition-all border-2 ${cuotas === val ? 'bg-primary border-primary text-surface shadow-lg shadow-primary/20' : 'bg-surface-container-highest border-transparent text-slate-400 hover:border-primary/30'}`}
                      >
                        {val} <span className="block text-[10px] opacity-60 uppercase font-normal">Meses</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center gap-3 text-slate-500 italic text-sm">
                  <Info className="w-4 h-4 text-primary" />
                  Monto a financiar: ${(price - pie).toLocaleString('es-CL')}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-primary p-12 rounded-3xl text-surface text-center shadow-2xl shadow-primary/20"
            >
              <Banknote className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h3 className="text-xl font-headline font-bold uppercase tracking-widest mb-2">Cuota Mensual Estimada</h3>
              <div className="text-6xl md:text-7xl font-headline font-bold mb-8 tracking-tighter">
                ${cuotaMensual.toLocaleString('es-CL')}
              </div>
              <p className="text-surface/70 text-sm mb-10 leading-relaxed">
                *Sujeto a evaluación comercial. Esta simulación es referencial y no constituye una oferta vinculante.
              </p>
              <button className="w-full bg-surface text-primary py-5 rounded-xl font-bold text-xl hover:scale-105 transition-transform shadow-xl">
                Solicitar Aprobación
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="exhibicion" className="py-24 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-headline font-bold mb-8">Ponte en <br /><span className="text-primary italic">Contacto</span></h2>
            <div className="space-y-6">
              {[
                { icon: <Phone className="w-6 h-6" />, label: "WhatsApp", value: "+56 9 6558 0512", link: "https://wa.me/56965580512" },
                { icon: <Phone className="w-6 h-6" />, label: "Teléfono", value: "9 6497 1350" },
                { icon: <Mail className="w-6 h-6" />, label: "Email", value: "abello.automotriz@gmail.com" },
                { icon: <Instagram className="w-6 h-6" />, label: "Instagram", value: "@Abello.autos" },
              ].map((item, idx) => (
                <a 
                  key={idx}
                  href={item.link || "#"} 
                  className={`flex items-center gap-6 p-6 bg-surface-container rounded-xl border border-white/5 hover:bg-surface-container-high transition-all group ${!item.link && 'cursor-default'}`}
                >
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">{item.label}</p>
                    <p className="text-xl font-bold text-slate-50">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="h-full min-h-[450px] bg-surface-container-high rounded-2xl overflow-hidden relative border border-white/5">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugLJatRi0poCxq5TQhAn5Y9Mvi_uoEnxbfszgARRoubKZW3IYuCF3gqyzVrOdQKxbhpPqmQoptPJWoUFdy0gnpsgXMZzHVqI0OVVi9YGWer_Jrp2DKGzJXLV3L8sBpXwi-IWSZ8WlouqWFZ-6eCfaUN9tO6B0QKKJ2k-YrKCGy7rrZkmrQE32DL8-AAbawqNyoJNBxplkH-cDUptkd5H-fIziBm-sIgktsUziVi3SXHPSyKdYnkTY8P0f0uoINRsDbI5NzmP-osfw" 
                alt="Location Map" 
                className="w-full h-full object-cover transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-slate-950/90 backdrop-blur-md p-8 rounded-xl border border-white/10">
                <p className="text-primary font-bold mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Visítanos
                </p>
                <p className="text-slate-50 text-lg leading-relaxed font-medium">
                  Av. Américo Vespucio 2901, <br />Los Cerrillos, Santiago.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 w-full py-20 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <img 
              src={logoUrl} 
              alt="Abello.autos Logo Footer" 
              className="h-24 w-auto object-contain mb-8"
              referrerPolicy="no-referrer"
            />
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
              La excelencia en el mercado automotriz de Santiago. Comprometidos con la calidad y la transparencia en cada transacción.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-500 hover:text-primary transition-colors border border-white/5">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-500 hover:text-primary transition-colors border border-white/5">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-slate-50 font-bold mb-6 uppercase tracking-widest text-xs">Enlaces</h4>
            <ul className="space-y-4">
              {["Privacy Policy", "Terms of Service", "Cookie Settings", "Career"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-500 hover:text-primary transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-slate-50 font-bold mb-6 uppercase tracking-widest text-xs">Contacto</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" /> +56 9 6497 1350
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" /> abello.automotriz@gmail.com
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-white/5 text-center text-slate-600 text-xs tracking-widest uppercase">
          © 2024 Abello.autos. Engineered for Precision.
        </div>
      </footer>
    </div>
  );
}
