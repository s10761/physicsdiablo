// PhysicsDiablo PUBLIC question bank — NO answer keys or solutions here!
// Answers and explanations live only server-side (Firestore answerKeys +
// Cloudflare KV), checked by the marking Worker after submission.
// Figures EXTRACTED from official CPhO PDFs (never drawn); full official
// preambles typeset in LaTeX (source of truth tools/contexts_latex.json).
// Sources (official English translations, Chinese Physical Society):
//   2018/2019/2020 CPhO Finals problems & solutions via olimpicos.net
// Every LQ carries group+part (all official subparts), context, contextImages.
export const QUESTIONS = [
 {
  "id": 26,
  "topic": "☠️ Diablo · CPhO 2019 P1(2)",
  "q": "For the broken wheel of figure a (annular disc $M=8m$, $R_1=\\frac45R_0$; two rod spokes of mass $m$; bisector of the spokes initially horizontal; released from rest, rolling without slipping): the angular acceleration $\\alpha$ at the instant the spoke $OB$ first reaches the vertical position is:",
  "image": "assets/cpho2019-fig11.png",
  "figureAlt": "Figure a from CPhO 2019 Problem 1: broken wheel",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$1.07\\times10^{-2}\\,g/R_0$",
   "$2.14\\times10^{-1}\\,g/R_0$",
   "$4.28\\times10^{-2}\\,g/R_0$",
   "$2.14\\times10^{-3}\\,g/R_0$",
   "$2.14\\times10^{-2}\\,g/R_0$",
   "$6.41\\times10^{-2}\\,g/R_0$",
   "$1.03\\times10^{-2}\\,g/R_0$",
   "$8.56\\times10^{-2}\\,g/R_0$",
   "$2.14\\times10^{-4}\\,g/R_0$",
   "$1.71\\times10^{-2}\\,g/R_0$"
  ],
  "group": "2019-P1",
  "part": 2
 },
 {
  "id": 27,
  "topic": "☠️ Diablo · CPhO 2019 P2(4)",
  "q": "For the half-cylinder of two leaky dielectrics in figure a (steady $V_0$ applied across the flat metal films, then disconnected at $t=0$): the voltage $V(t)$ between the films for $t>0$ is:",
  "figureAlt": "Figure a from CPhO 2019 Problem 2: half-annulus, voltage V0 across flat faces",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$V_0\\left(e^{-\\sigma_1t/(\\varepsilon_{r1}\\varepsilon_0)}+e^{-\\sigma_2t/(\\varepsilon_{r2}\\varepsilon_0)}\\right)$",
   "$V_0e^{-(\\sigma_1+\\sigma_2)t/(\\varepsilon_{r1}\\varepsilon_0)}$",
   "$\\frac{\\theta_0V_0}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}e^{-\\sigma_1t/(\\varepsilon_{r1}\\varepsilon_0)}+\\frac{(\\pi-\\theta_0)V_0}{(\\sigma_2/\\sigma_1)\\theta_0+(\\pi-\\theta_0)}e^{-\\sigma_2t/(\\varepsilon_{r2}\\varepsilon_0)}$",
   "$V_0e^{-t/(R_1C_1+R_2C_2)}$",
   "$\\frac{\\theta_0V_0}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}e^{-\\sigma_1t/(\\varepsilon_{r1}\\varepsilon_0)}$",
   "$V_0\\left(e^{-t/(R_1C_1)}+e^{-t/(R_2C_2)}\\right)$",
   "$\\frac{(\\pi-\\theta_0)V_0}{(\\sigma_2/\\sigma_1)\\theta_0+(\\pi-\\theta_0)}e^{-\\sigma_2t/(\\varepsilon_{r2}\\varepsilon_0)}$",
   "$V_0\\cosh(t/R_1C_1)$",
   "zero for all $t>0$",
   "$V_0e^{+\\sigma_1t/(\\varepsilon_{r1}\\varepsilon_0)}$"
  ],
  "group": "2019-P2",
  "part": 4
 },
 {
  "id": 28,
  "topic": "☠️ Diablo · CPhO 2019 P3(3)",
  "q": "In the superconducting gravimeter bridge (figure c), a plate of area $A$ and mass $m$ sits symmetrically between two plates a distance $d$ apart, forming capacitors $C_1,C_2$ each biased at $V_C$. Gravity changes by $\\Delta g$; balance is restored by raising $C_1$'s voltage by $\\Delta V$ and lowering $C_2$'s by $\\Delta V$. The relation is:",
  "image": "assets/cpho2019-p3-figc.png",
  "figureAlt": "Figure c from CPhO 2019 Problem 3: AC bridge circuit with C1, C2, L0, C0",
  "figureCaption": "Figure c (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$\\Delta g=\\frac{2\\varepsilon_0A}{md^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8\\varepsilon_0A}{md^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8\\varepsilon_0A}{md^2}(\\Delta V)^2$",
   "$\\Delta g=\\frac{4\\varepsilon_0A}{md^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8A}{m\\varepsilon_0d^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8\\varepsilon_0}{mAd^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8\\varepsilon_0AV_C}{md^2\\Delta V}$",
   "$\\Delta g=\\frac{16\\varepsilon_0A}{md^2}V_C\\Delta V$",
   "$\\Delta g=\\frac{8\\varepsilon_0A}{m^2d^2}V_C\\Delta V$",
   "$\\frac{8\\pi\\varepsilon_0A}{md^2}V_C\\Delta V$"
  ],
  "group": "2019-P3",
  "part": 3
 },
 {
  "id": 29,
  "topic": "☠️ Diablo · CPhO 2019 P4(3)",
  "q": "Air ($p_0=1.01\\times10^5\\ \\mathrm{Pa}$, $T_0=288\\ \\mathrm{K}$) is compressed adiabatically to $p_1=1.45\\times10^5\\ \\mathrm{Pa}$ ($\\gamma=7/5$), then cooled isobarically back to $T_0$ before filling a $V_0=400\\ \\mathrm{cm^3}$ cylinder ($M_{\\mathrm{air}}=29.0\\ \\mathrm{g/mol}$, $R=8.31\\ \\mathrm{J\\,K^{-1}mol^{-1}}$). The total work done by the surroundings on the gas entering the cylinder, through both processes, is:",
  "options": [
   "$11.0\\ \\mathrm{J}$",
   "$22.1\\ \\mathrm{J}$",
   "$15.8\\ \\mathrm{J}$",
   "$6.32\\ \\mathrm{J}$",
   "$44.2\\ \\mathrm{J}$",
   "$9.46\\ \\mathrm{J}$",
   "$31.6\\ \\mathrm{J}$",
   "$22.1\\times10^{-3}\\ \\mathrm{J}$",
   "$157.8\\ \\mathrm{J}$",
   "$63.2\\ \\mathrm{J}$"
  ],
  "group": "2019-P4",
  "part": 3
 },
 {
  "id": 30,
  "topic": "☠️ Diablo · CPhO 2019 P5(2)",
  "q": "A He–Ne laser beam of diameter $D_1=1.5\\ \\mathrm{mm}$ passes through a beam expander (concave lens $f_1=-6.3\\ \\mathrm{mm}$, convex lens $f_2=25.2\\ \\mathrm{mm}$) as in figure a. The diameter $D_2$ of the expanded parallel beam is:",
  "figureAlt": "Figure a from CPhO 2019 Problem 5: beam expander with concave and convex lenses",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$3.0\\ \\mathrm{mm}$",
   "$12.0\\ \\mathrm{mm}$",
   "$6.00\\times10^{-2}\\ \\mathrm{mm}$",
   "$6.0\\ \\mathrm{mm}$",
   "$1.50\\ \\mathrm{mm}$",
   "$9.0\\ \\mathrm{mm}$",
   "$6.0\\times10^{3}\\ \\mathrm{mm}$",
   "$4.65\\ \\mathrm{mm}$",
   "$2.43\\ \\mathrm{mm}$",
   "$24.3\\ \\mathrm{mm}$"
  ],
  "group": "2019-P5",
  "part": 2
 },
 {
  "id": 31,
  "topic": "☠️ Diablo · CPhO 2019 P5(7)",
  "q": "In the optical-tweezers potential-well model ($U(r)=-U_0(1-r^2/b^2)$ for $r\\le b$, Maxwell–Boltzmann speeds at temperature $T$), compare the trapping probabilities $P_m$ (sphere mass $m$) and $P_{2m}$ (sphere mass $2m$, same $U_0,T$):",
  "options": [
   "$P_{2m}=2P_m$",
   "$P_{2m}=P_m/2$",
   "$P_{2m}=P_m^2$",
   "$P_{2m}=\\sqrt2\\,P_m$",
   "$P_{2m}=P_m/\\sqrt2$",
   "$P_{2m}=0$",
   "$P_{2m}=P_m$",
   "$P_{2m}=4P_m$",
   "$P_{2m}=P_m/4$",
   "$P_{2m}=e^{-U_0/k_BT}P_m$"
  ],
  "group": "2019-P5",
  "part": 7
 },
 {
  "id": 32,
  "topic": "☠️ Diablo · CPhO 2019 P6(2)",
  "q": "From the 2012 transit of Venus data in figure a (total transit chord time $t_P=6\\mathrm{h}\\,21\\mathrm{m}\\,47\\mathrm{s}$; $r_{VE}=S_{SV}/S_{SE}=0.72$; $T_V=0.615\\ \\mathrm{yr}$ and $T_E=1.00\\ \\mathrm{yr}$): the chord $D_P$ Venus sweeps across the Sun's disc, as a fraction of the Sun–Earth distance $S_{SE}$, is:",
  "image": "assets/cpho2019-p6-figa.png",
  "figureAlt": "Figure a from CPhO 2019 Problem 6: 2012 transit of Venus across the Sun with contact times",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$1/27$",
   "$1/270$",
   "$1/68$",
   "$1/135$",
   "$1/54$",
   "$1/105$",
   "$3/135$",
   "$1/10$",
   "$1/1350$",
   "$1/100$"
  ],
  "group": "2019-P6",
  "part": 2
 },
 {
  "id": 34,
  "topic": "☠️ Diablo · CPhO 2020 P2",
  "q": "An isolated conducting sphere of radius $R_0$ has its centre a distance $a>R_0$ from a stationary point charge $Q$. The magnitude of the (single) image charge inside the sphere is:",
  "options": [
   "$\\frac{R_0^2}{a^2}Q$",
   "$\\frac{a}{R_0}Q$",
   "$\\frac{R_0}{2a}Q$",
   "$2\\frac{R_0}{a}Q$",
   "$Q$",
   "$\\frac{R_0}{a}Q$",
   "$\\frac{a^2}{R_0^2}Q$",
   "$\\frac{R_0^3}{a^3}Q$",
   "$\\frac{1}{2}\\frac{R_0}{a}Q$",
   "$\\frac{R_0}{a^2}Q$"
  ],
  "group": "2020-P2",
  "part": 1,
  "context": "When two conducting spheres in an electric field are brought close together, the field between them is markedly enhanced. This problem explores that phenomenon. The permittivity of vacuum is $\\varepsilon_0$."
 },
 {
  "id": 35,
  "topic": "☠️ Diablo · CPhO 2020 P3",
  "q": "A quantum Otto cycle ($A\\to B$ isochoric heating, $B\\to C$ adiabatic, $C\\to D$ isochoric cooling, $D\\to A$ adiabatic; in the adiabatics the excited-state probability $p_1$ is unchanged, gaps $E_B$ (hot) and $E_C$ (cold)) has efficiency:",
  "figureAlt": "Figure 2a from CPhO 2020: P-V diagram of Otto cycle",
  "figureCaption": "Figure 2a (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$1-E_B/E_C$",
   "$1-\\sqrt{E_C/E_B}$",
   "$E_B/E_C-1$",
   "$1-E_C/E_B$",
   "$(E_B-E_C)/(E_B+E_C)$",
   "$1-(E_C/E_B)^2$",
   "$E_C/E_B$",
   "$1-2E_C/E_B$",
   "$(E_B-E_C)/E_C$",
   "$1-E_B/(2E_C)$"
  ],
  "group": "2020-P3",
  "part": 3,
  "partLabel": "(3)(i)"
 },
 {
  "id": 36,
  "topic": "☠️ Diablo · CPhO 2020 P4",
  "q": "Laser light of frequency $f\\sim10^{14}\\ \\mathrm{Hz}$ is scattered by a fluid particle moving at $v=1\\ \\mathrm{m/s}$ ($v\\ll c$). The maximum possible frequency difference $|\\Delta f|$ between scattered and incident light is of order:",
  "image": "assets/cpho2020-p4-img1.png",
  "figureAlt": "Figure 4b from CPhO 2020: dual-beam Doppler velocimetry setup",
  "figureCaption": "Figure 4b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$0.07\\ \\mathrm{MHz}$",
   "$7\\ \\mathrm{MHz}$",
   "$0.7\\ \\mathrm{GHz}$",
   "$70\\ \\mathrm{MHz}$",
   "$0.7\\ \\mathrm{MHz}$",
   "$7\\ \\mathrm{Hz}$",
   "$0.007\\ \\mathrm{MHz}$",
   "$3.5\\ \\mathrm{MHz}$",
   "$1.4\\ \\mathrm{MHz}$",
   "$700\\ \\mathrm{MHz}$"
  ],
  "group": "2020-P4",
  "part": 1,
  "context": "Since Yeh and Cummins observed in 1964 the Doppler shift of the light scattered by particles in a water flow, laser Doppler velocimetry has found wide application. In order to obtain a sufficient scattered-light intensity, tracer scattering particles of suitable size and concentration are usually spread in the fluid; when laser light falls on the moving particles it is scattered, and this gives information about the velocity of the particles (and of the fluid). Let the angle between the particle velocity $v$ and the vertical direction be $\\beta$.",
  "contextImages": [
   "assets/cpho2020-p4-img1.png",
   "assets/cpho2020-p4-img2.png"
  ]
 },
 {
  "id": 37,
  "topic": "☠️ Diablo · CPhO 2020 P5",
  "q": "A pulsar signal of frequency $f$ travels distance $d$ through magnetized interstellar plasma (electron density $n_e$, field $B$; $f_p\\ll f$, $f_B\\ll f$). Its arrival delay relative to vacuum, $\\Delta t_\\mp$ for the two circular polarizations, is approximately:",
  "options": [
   "$\\frac{d}{c}\\cdot\\frac{f_p^2}{2f^2}\\left(1\\pm\\frac{2f_B}{f}\\right)$",
   "$\\frac{d}{c}\\cdot\\frac{2f^2}{f_p^2}\\left(1\\pm\\frac{2f_B}{f}\\right)$",
   "$\\frac{d}{c}\\cdot\\frac{f_p^2}{f^2}$",
   "$\\frac{d}{c}\\cdot\\frac{f^2}{2f_p^2}\\left(1\\pm\\frac{f_B}{f}\\right)$",
   "$\\frac{2d}{c}\\cdot\\frac{f_p^2}{f^2}\\left(1\\mp\\frac{2f_B}{f}\\right)$",
   "$\\frac{d}{c}\\cdot\\frac{f_p}{2f}\\left(1\\pm\\frac{2f_B}{f}\\right)$",
   "$0$",
   "$\\frac{d}{c}\\cdot\\frac{f_p^2}{2f^2}\\left(1\\pm\\frac{f_B}{2f}\\right)$",
   "$\\frac{d}{c}\\cdot\\frac{f_p^2}{2f^2}\\left(1\\pm\\frac{2f}{f_B}\\right)$",
   "$\\frac{d}{c}\\cdot\\frac{f_p^2}{2f^2}e^{\\pm2f_B/f}$"
  ],
  "group": "2020-P5",
  "part": 3
 },
 {
  "id": 38,
  "topic": "☠️ Diablo · CPhO 2020 P6",
  "q": "In the apparatus of figure 6a, antiprotons ($\\bar p$) produced by a 6.8 GeV proton beam on a stationary proton target (antiproton momentum $\\bar P_p\\approx P/4$ where $P$ is the incident momentum, $m_pc^2=938\\ \\mathrm{MeV}$) travel the $l=12\\ \\mathrm{m}$ from scintillator $S_1$ to $S_2$. The flight time $S_1\\to S_2$ is:",
  "image": "assets/cpho2020-p6-img1.png",
  "figureAlt": "Figure 6a from CPhO 2020: antiproton detector with scintillation counters S1 S2 S3 and Cherenkov counters C1 C2",
  "figureCaption": "Figure 6a (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$4.58\\ \\mathrm{ns}$",
   "$458\\ \\mathrm{ns}$",
   "$40.0\\ \\mathrm{ns}$",
   "$12.0\\ \\mathrm{ns}$",
   "$45.8\\ \\mathrm{ms}$",
   "$137\\ \\mathrm{ns}$",
   "$91.6\\ \\mathrm{ns}$",
   "$45.8\\ \\mathrm{ns}$",
   "$22.9\\ \\mathrm{ns}$",
   "$400\\ \\mathrm{ns}$"
  ],
  "group": "2020-P6",
  "part": 1,
  "context": "Antiparticles were first predicted by Dirac’s theory. In 1932 Anderson, while studying cosmic rays, discovered the antiparticle of the electron — the positron. Since then antiprotons and other antiparticles have been discovered one after another. Bombarding a stationary proton target with a high-energy proton beam of single-particle energy $6.8\\ \\mathrm{GeV}$ can produce antiprotons; the reaction is $p+p\\to p+p+p+\\bar p$, followed by $\\bar p\\to\\pi^-+\\cdots$. The annihilation of protons and antiprotons can produce $\\pi^-$-mesons, so the antiproton beam is accompanied by a large number of $\\pi^-$-mesons as well. Figure 6a is a schematic diagram of the experimental apparatus used to detect antiprotons. The antiproton $\\bar p$ and $\\pi^-$-meson beams pass in turn through the scintillation counters $S_1$, $S_2$ and $S_3$; $S_1$ and $S_2$ are a distance $l=12\\ \\mathrm{m}$ apart. Between $S_2$ and $S_3$ are placed the Cherenkov counters $C_1$ and $C_2$. A Cherenkov counter determines the speed of a charged particle by detecting Cherenkov radiation — the electromagnetic radiation excited when a charged particle moves in a medium faster than the speed of light in that medium. $C_1$ registers only the faster $\\pi^-$-mesons and $C_2$ only the slower antiprotons. The role of $S_3$ in the experiment is to check whether the preceding counting result is genuine.",
  "contextImages": [
   "assets/cpho2020-p6-img1.png",
   "assets/cpho2020-p7-img1.png",
   "assets/cpho2020-p7-img2.png"
  ]
 },
 {
  "id": 39,
  "topic": "☠️ Diablo · CPhO 2020 P7",
  "q": "For the suspended qi vessel of figure 7b ($R_1=R$, $R_2=\\sqrt3\\,R$, shell offset $t=0.3R$, $l$ such that $3l=2R_2$ in the official geometry), the horizontal coordinate $x_C$ of the (empty) vessel's centre of mass, measured from $O$ toward $O'$ positive, is:",
  "image": "assets/cpho2020-p8-img2.png",
  "figureAlt": "Figure 7b from CPhO 2020: sectional view of qi vessel with inner radius R1, outer R2, axes Z and Z prime offset by t",
  "figureCaption": "Figure 7b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$-0.118R$",
   "$+0.118R$",
   "$-0.236R$",
   "$-0.059R$",
   "$-0.396R$",
   "$-0.656R$",
   "$0$",
   "$-1.18R$",
   "$+0.656R$",
   "$-0.0118R$"
  ],
  "group": "2020-P7",
  "part": 1,
  "context": "According to the “You Zuo” chapter of the Xunzi, Confucius visited the temple of Duke Huan of Lu, where there was a qi (欹, read qī) vessel. Of the qi vessel it is said: “empty, it tilts; half full, it stands upright; brimful, it topples.” A real suspended qi vessel is shown in Fig. 7a: when the vessel is empty the body tilts; when the water poured in is moderate the body stands upright; when too much water is poured in the body overturns. Figure 7b is a front sectional view of the suspended qi vessel. The whole outer profile of the qi vessel is a surface of revolution about the $Z$ axis; the $Z'$ axis is the symmetry axis of the inner bore. The radii of the hemispherical shells of the inner wall and of the outer wall of the vessel are $R_1=R$ and $R_2=\\sqrt3\\,R$, and the centres $O$ and $O'$ of the two hemispheres both lie on the $X$ axis. The $Z'$ axis and the $Z$ axis are a distance $t=3R/10$ apart, and the length of the cylindrical part of the qi vessel is $l=2R$. The straight line containing the pair of suspension points of the qi vessel meets the $XOZ$ plane at the point $Q$, whose coordinates are $(x_Q=-R/10,\\ z_Q=2\\sqrt3 R/11)$. The material of the qi vessel is uniform and its density $\\rho_1$ is 3 times the density $\\rho_2$ of water. Neglect friction.",
  "contextImages": [
   "assets/cpho2020-p8-img1.png",
   "assets/cpho2020-p8-img2.png"
  ],
  "partLabel": "(1)(i)"
 },
 {
  "id": 40,
  "topic": "☠️ Diablo · CPhO 2019 P1",
  "group": "2019-P1",
  "part": 1,
  "q": "Every new model of car must pass destructive testing before it leaves the factory. In one car test, one of the three spokes of a car wheel was knocked off; the cross section of the wheel is shown in the figure. The wheel may be regarded as made of a wheel disc with inner and outer radii $R_1 = \\frac{4}{5}R_0$ and $R_0$, together with two spokes (assume that the disc may be treated as a uniform annular disc and each spoke as a uniform thin rod; each spoke has mass $m$, and the mass of the disc is $M = 8m$). The wheel is released from rest at the position shown in figure a; at the moment of release, the bisector of the angle spanned by the two spokes is exactly horizontal. After the release the wheel rolls without slipping on the horizontal ground. Find (1) the angular acceleration of the wheel just after the release. Choose the magnitude $\\alpha_0$ from the options below:",
  "image": "assets/cpho2019-fig11.png",
  "figureAlt": "Figure a from CPhO 2019 Problem 1: broken wheel",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF; English translation, Chinese Physical Society)",
  "options": [
   "$1.18\\times10^{-2}\\,g/R_0$",
   "$2.36\\times10^{-1}\\,g/R_0$",
   "$5.72\\times10^{-2}\\,g/R_0$",
   "$2.36\\times10^{-3}\\,g/R_0$",
   "$4.71\\times10^{-2}\\,g/R_0$",
   "$1.57\\times10^{-2}\\,g/R_0$",
   "$3.54\\times10^{-2}\\,g/R_0$",
   "$2.36\\times10^{-2}\\,g/R_0$",
   "$9.43\\times10^{-2}\\,g/R_0$",
   "$2.36\\times10^{-4}\\,g/R_0$"
  ],
  "context": "Every new model of car must pass destructive testing before it leaves the factory. In one car test, one of the three spokes of a car wheel was knocked off; the cross section of the wheel is shown in the figure. The wheel may be regarded as made of a wheel disc with inner and outer radii $R_1=\\frac{4}{5}R_0$ and $R_0$, together with two spokes (assume that the disc may be treated as a uniform annular disc and each spoke as a uniform thin rod; each spoke has mass $m$, and the mass of the disc is $M=8m$). The wheel is released from rest at the position shown in figure a; at the moment of release, the bisector of the angle spanned by the two spokes is exactly horizontal. After the release the wheel rolls without slipping on the horizontal ground. Find",
  "contextImages": [
   "assets/cpho2019-p1-img1.png"
  ]
 },
 {
  "id": 41,
  "topic": "☠️ Diablo · CPhO 2019 P4",
  "group": "2019-P4",
  "part": 1,
  "q": "Air enters a turbocharger at $p_0=1.01\\times10^5\\ \\mathrm{Pa}$, $T_0=15^\\circ\\mathrm{C}$; it is compressed adiabatically to $p_1=1.45\\times10^5\\ \\mathrm{Pa}$, then cooled isobarically back to $T_0$ before filling the cylinder ($V_0=400\\ \\mathrm{cm^3}$, $M=29.0\\ \\mathrm{g/mol}$, $\\gamma=7/5$, $R=8.31\\ \\mathrm{J\\,K^{-1}mol^{-1}}$). (1) The mass of air in the cylinder in this case is:",
  "options": [
   "$0.0703\\ \\mathrm{g}$",
   "$0.352\\ \\mathrm{g}$",
   "$7.03\\ \\mathrm{g}$",
   "$0.485\\ \\mathrm{g}$",
   "$1.41\\ \\mathrm{g}$",
   "$0.703\\ \\mathrm{g}$",
   "$0.638\\ \\mathrm{g}$",
   "$7.03\\times10^{-3}\\ \\mathrm{g}$",
   "$1.76\\ \\mathrm{g}$",
   "$0.176\\ \\mathrm{g}$"
  ],
  "context": "A car is powered by the combustion of the air in the engine cylinder with petrol; the output power of the engine is proportional to the mass of air that enters the cylinder. To raise the power, many cars are fitted with a turbocharger, which compresses the air before it enters the engine cylinder in order to increase the density of the air; to increase the air density still further, the air is also passed through an intercooler, so that it enters the cylinder after its temperature has been lowered. In a typical device the initial pressure of the air entering the turbocharger is one atmosphere, $p_0=1.01\\times10^5\\ \\mathrm{Pa}$, and its temperature is $T_0=15^\\circ\\mathrm{C}$. After the turbocharger the air is compressed adiabatically to $p_1=1.45\\times10^5\\ \\mathrm{Pa}$; then it passes through the intercooler, where it is cooled isobarically back to the initial temperature $T_0$ and fills the cylinder. Assume that air is an ideal gas. The volume of the cylinder is $V_0=400\\ \\mathrm{cm^3}$, the molar mass of air is $M=29.0\\ \\mathrm{g\\,mol^{-1}}$, the ratio of the molar heat capacities is $\\gamma=7/5$, and the universal gas constant is $R=8.31\\ \\mathrm{J\\,K^{-1}\\,mol^{-1}}$."
 },
 {
  "id": 42,
  "topic": "☠️ Diablo · CPhO 2019 P4",
  "group": "2019-P4",
  "part": 2,
  "q": "For the same turbocharger (adiabatic compression $p_0\\to p_1$, $\\gamma=7/5$), if there were NO intercooler — air fed to the cylinder straight after adiabatic compression, still at $p_1$ but at its adiabatic temperature — the mass of air in the cylinder would be:",
  "options": [
   "$0.703\\ \\mathrm{g}$",
   "$0.485\\ \\mathrm{g}$",
   "$0.319\\ \\mathrm{g}$",
   "$1.41\\ \\mathrm{g}$",
   "$0.638\\ \\mathrm{g}$",
   "$0.0703\\ \\mathrm{g}$",
   "$7.03\\ \\mathrm{g}$",
   "$0.550\\ \\mathrm{g}$",
   "$0.638\\times10^{-3}\\ \\mathrm{g}$",
   "$1.10\\ \\mathrm{g}$"
  ]
 },
 {
  "id": 43,
  "topic": "☠️ Diablo · CPhO 2020 P1",
  "group": "2020-P1",
  "part": 1,
  "q": "Chadwick bombarded stationary nuclei (H of mass $m_H$, or $^{14}\\mathrm{N}$ of mass $14m_H$) with neutrons of mass $m$ and speed $v_0$. Maximum outgoing speeds observed: hydrogen $3.30\\times10^7\\ \\mathrm{m/s}$, nitrogen $4.70\\times10^6\\ \\mathrm{m/s}$. The neutron mass $m$, in units of $m_H$, is approximately:",
  "options": [
   "$0.58$",
   "$1.16$",
   "$2.32$",
   "$0.29$",
   "$7.02$",
   "$1.00$",
   "$14.0$",
   "$0.116$",
   "$4.64$",
   "$0.0714$"
  ],
  "context": "China’s large scientific facility, the spallation neutron source, was completed and put into service in 2018; it has wide applications in many fields. Historically, Chadwick first confirmed the existence of the neutron and measured its mass in 1932. In 1939 Hahn and others found that bombarding uranium nuclei with neutrons makes them fission and release neutrons at the same time, which triggers a chain reaction. To make the chain reaction proceed in a sustained and controllable way, the neutrons released by the uranium nuclei can be moderated by elastic collisions. Neglect relativistic effects."
 },
 {
  "id": 44,
  "topic": "☠️ Diablo · CPhO 2020 P1",
  "group": "2020-P1",
  "part": 2,
  "q": "A nitrogen-14 nucleus, initially at rest, is struck repeatedly by neutrons all of speed $v_0$ (using your part (1) result for $m/m_H$; $^{14}\\mathrm{N}$ mass $m_N=14m_H$), every collision giving the nucleus the largest possible speed increase. After how many collisions is the nitrogen nucleus's kinetic energy approximately equal to one neutron's initial kinetic energy?",
  "options": [
   "$1$",
   "$5$",
   "$15$",
   "$2$",
   "$7$",
   "$28$",
   "$4$",
   "$10$",
   "$3$",
   "$30$"
  ]
 },
 {
  "id": 45,
  "topic": "☠️ Diablo · CPhO 2020 P1",
  "group": "2020-P1",
  "part": 3,
  "q": "Those neutrons, slowed by many collisions, are in thermal equilibrium with Maxwell speed distribution $f(v)=4\\pi\\left(\\frac{m}{2\\pi k_BT}\\right)^{3/2}v^2e^{-mv^2/(2k_BT)}$. The kinetic energy corresponding to the most probable speed is:",
  "options": [
   "$\\frac12k_BT$",
   "$2k_BT$",
   "$\\frac32k_BT$",
   "$k_BT/4$",
   "$3k_BT$",
   "$k_BT$",
   "$4k_BT$",
   "$k_BT/2\\pi$",
   "$\\sqrt{2}\\,k_BT$",
   "$k_BT/3$"
  ]
 },
 {
  "id": 46,
  "topic": "☠️ Diablo · CPhO 2019 P2",
  "group": "2019-P2",
  "part": 1,
  "q": "Half-cylinder (length $l$, radii $a,b$) of two leaky dielectrics ($\\varepsilon_{r1},\\sigma_1$ for $0\\le\\varphi<\\theta_0$; $\\varepsilon_{r2},\\sigma_2$ for $\\theta_0<\\varphi\\le\\pi$), steady $V_0$ across the flat films, vacuum permittivity $\\varepsilon_0$, edge effects neglected. In steady state the field magnitude $E_1$ in region 1 (at radius $r$) is:",
  "image": "assets/cpho2019-p2-img1.png",
  "figureAlt": "Figure a from CPhO 2019 Problem 2",
  "figureCaption": "Figure a (extracted from the official CPhO 2019 PDF)",
  "options": [
   "$\\frac{V_0}{r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$",
   "$\\frac{V_0}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}$",
   "$\\frac{\\sigma_1V_0}{\\sigma_2r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$",
   "$\\frac{V_0}{r(\\pi-\\theta_0)}$",
   "$\\frac{V_0}{r\\theta_0}$",
   "$\\frac{2V_0}{r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$",
   "$\\frac{V_0(\\pi-\\theta_0)}{r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$",
   "$\\frac{V_0}{2r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$",
   "$\\frac{V_0}{r[(\\sigma_2/\\sigma_1)\\theta_0+(\\pi-\\theta_0)]}$",
   "$\\frac{\\sigma_2V_0}{\\sigma_1r[\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)]}$"
  ],
  "context": "A half cylinder of length $l$, with inner radius $a$ and outer radius $b$, is made of two different lossy dielectrics. Their relative permittivities and conductivities are $\\varepsilon_{r1}$ and $\\sigma_1$ (in the region $0\\le\\varphi<\\theta_0$), and $\\varepsilon_{r2}$ and $\\sigma_2$ (in the region $\\theta_0<\\varphi\\le\\pi$). The cross section is shown in figure a. Metal films are deposited on the two bottom faces on the two sides of the half cylinder; a DC voltage $V_0$ is applied between the two metal films, and a steady state has been reached. The permittivity of vacuum is $\\varepsilon_0$; the relative permittivities of the two dielectrics are large and their conductivities are small. Neglect edge effects.",
  "contextImages": [
   "assets/cpho2019-p2-img1.png"
  ]
 },
 {
  "id": 47,
  "topic": "☠️ Diablo · CPhO 2019 P2",
  "group": "2019-P2",
  "part": 2,
  "q": "For the same half-cylinder in steady state at voltage $V_0$ (length $l$, radii $a,b$, sectors $\\theta_0$ and $\\pi-\\theta_0$ with conductivities $\\sigma_1,\\sigma_2$): the total charge $Q$ accumulated on the interface $\\varphi=\\theta_0$ is:",
  "options": [
   "$\\frac{\\varepsilon_0V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(1-\\sigma_1/\\sigma_2)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}$",
   "$2\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_2/\\sigma_1-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{a}{b}$",
   "$\\frac{(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_0(\\sigma_1/\\sigma_2-1)V_0l}{\\theta_0+(\\sigma_1/\\sigma_2)(\\pi-\\theta_0)}\\cdot\\frac{b-a}{a}$"
  ]
 },
 {
  "id": 48,
  "topic": "☠️ Diablo · CPhO 2019 P3",
  "group": "2019-P3",
  "part": 1,
  "q": "Assume the Earth is a uniform sphere of radius $6370\\ \\mathrm{km}$ whose surface gravitational acceleration is $g_0=9.80\\ \\mathrm{m\\,s^{-2}}$ (rotation neglected). Underground there is a spherical lake of water ($\\rho_w=1.0\\times10^3\\ \\mathrm{kg\\,m^{-3}}$), diameter $20\\ \\mathrm{km}$, whose centre is $15\\ \\mathrm{km}$ below the ground surface. ($G=6.67\\times10^{-11}\\ \\mathrm{N\\,m^2\\,kg^{-2}}$.) Find the small change $\\Delta g$ of the gravitational acceleration at the ground surface directly above the lake. Choose $\\Delta g$ from the options below:",
  "options": [
   "$-1.24\\times10^{-3}\\ \\mathrm{m/s^2}$",
   "$+1.24\\times10^{-3}\\ \\mathrm{m/s^2}$",
   "$+5.6\\times10^{-3}\\ \\mathrm{m/s^2}$",
   "$-5.6\\times10^{-3}\\ \\mathrm{m/s^2}$",
   "$-5.6\\times10^{-4}\\ \\mathrm{m/s^2}$",
   "$-5.6\\times10^{-2}\\ \\mathrm{m/s^2}$",
   "$-2.8\\times10^{-3}\\ \\mathrm{m/s^2}$",
   "$-1.12\\times10^{-2}\\ \\mathrm{m/s^2}$",
   "$-2.24\\times10^{-2}\\ \\mathrm{m/s^2}$",
   "$-5.6\\times10^{-5}\\ \\mathrm{m/s^2}$"
  ],
  "context": "Long-term high-precision observation of the small variations of the gravitational acceleration at the surface of the Earth, and of their distribution, with a superconducting gravimeter yields information about the internal structure of the Earth — mantle motion, mass distribution, solid tides, groundwater and mineral distribution — as well as external data such as ocean tides and climate change. A superconducting gravimeter has high sensitivity (down to $10^{-9}$ of the surface gravitational acceleration) and good stability, and is at present the gravity-observing device most widely used in the earth sciences. As the number of superconducting gravimeters distributed over the globe increases, and as observation networks and data sharing are established, new opportunities are provided for the development of the earth sciences and for precise tests of the law of gravitation. Answer the following questions about the gravity change caused by the distribution of groundwater and about the principle of the superconducting gravimeter.",
  "contextImages": [
   "assets/cpho2019-p4-img1.png",
   "assets/cpho2019-p4-img2.png",
   "assets/cpho2019-p4-img3.png"
  ]
 },
 {
  "id": 49,
  "topic": "☠️ Diablo · CPhO 2019 P3",
  "group": "2019-P3",
  "part": 2,
  "q": "A superconducting ring of mass $m$, diameter $D$, is levitated by a quasi-Helmholtz pair (upper coil $\\alpha N$ turns, lower $N$ turns, both radius $R$, centres separated by $R$, series current $i_0$). Near the upper coil plane $B_z=B_0[1-\\beta(z-R)]$, $B_r=\\frac12\\beta B_0 r$. The radial coefficient $\\beta$ is:",
  "options": [
   "$\\frac{3}{2R(2\\sqrt2\\alpha+1)}$",
   "$\\frac{3(2\\sqrt2\\alpha+1)}{2R}$",
   "$\\frac{3}{\\sqrt2R(\\alpha+1)}$",
   "$\\frac{1}{2R}$",
   "$\\frac{3\\alpha}{2R}$",
   "$\\frac{3}{4\\sqrt2\\,R\\alpha}$",
   "$\\frac{2\\sqrt2\\alpha+1}{3R}$",
   "$\\frac{3(R/\\alpha)}{2}$",
   "$\\frac{\\sqrt2}{2R(2\\sqrt2\\alpha+1)}$",
   "$\\frac{3}{2R\\sqrt{\\alpha}}$"
  ],
  "partLabel": "(2)(i)"
 },
 {
  "id": 50,
  "topic": "☠️ Diablo · CPhO 2019 P3",
  "group": "2019-P3",
  "part": 2,
  "q": "For the same levitated superconducting ring (self-inductance $L$, diameter $D$, flux conserved = 0 initially, levitated in the upper coil plane $z=R$ where $B_z=B_0$): the induced ring current $I_0$ at equilibrium is:",
  "options": [
   "$I_0=+\\frac{\\pi D^2B_0}{4L}$",
   "$I_0=-\\frac{\\pi D^2B_0}{4L}$",
   "$I_0=-\\frac{4L}{\\pi D^2B_0}$",
   "$I_0=-\\frac{\\pi D B_0}{4L}$",
   "$I_0=-\\frac{2\\pi D^2B_0}{L}$",
   "$I_0=0$",
   "$I_0=-\\frac{\\pi D^2B_0}{L}$",
   "$I_0=-\\frac{\\pi D^2}{4LB_0}$",
   "$I_0=+\\frac{4L}{\\pi D^2B_0}$",
   "$I_0=-\\frac{\\pi D^2B_0}{8L}$"
  ],
  "partLabel": "(2)(ii)"
 },
 {
  "id": 51,
  "topic": "☠️ Diablo · CPhO 2019 P3",
  "group": "2019-P3",
  "part": 2,
  "q": "For the same levitated ring (equilibrium: upward Ampère force from $B_r$ balances $mg$, with $B_r=\\frac12\\beta B_0r$ at $r=D/2$): the local gravitational acceleration $g_0$ in terms of $\\beta,B_0,D,L,m$ is:",
  "options": [
   "$g_0=\\frac{\\beta\\pi^2D^4B_0^2}{16Lm}$",
   "$g_0=\\frac{\\beta\\pi D^2B_0^2}{4Lm}$",
   "$g_0=\\frac{16Lm}{\\beta\\pi^2D^4B_0^2}$",
   "$g_0=\\frac{\\beta\\pi^2D^4B_0^2}{4Lm}$",
   "$g_0=\\frac{\\pi^2D^3B_0^2}{16Lm}$",
   "$g_0=\\frac{\\beta\\pi^2D^5B_0^2}{16Lm}$",
   "$g_0=\\frac{\\beta\\pi^2D^4B_0}{16Lm}$",
   "$g_0=\\frac{8\\beta\\pi^2D^4B_0^2}{Lm}$",
   "$g_0=\\frac{\\beta\\pi^2D^4B_0^2}{16L}$",
   "$g_0=\\frac{\\beta D^4B_0^2}{16Lm}$"
  ],
  "partLabel": "(2)(iii)"
 },
 {
  "id": 52,
  "topic": "☠️ Diablo · CPhO 2019 P5",
  "group": "2019-P5",
  "part": 1,
  "q": "A He–Ne laser ($\\lambda=632.8\\ \\mathrm{nm}$, beam diameter $D_1=1.5\\ \\mathrm{mm}$) is focused by an objective of focal length $f=4.0\\ \\mathrm{mm}$ in air. The diffraction-limited focused spot diameter is:",
  "options": [
   "$0.412\\ \\mu\\mathrm{m}$",
   "$41.2\\ \\mu\\mathrm{m}$",
   "$2.06\\ \\mu\\mathrm{m}$",
   "$8.24\\ \\mu\\mathrm{m}$",
   "$1.03\\ \\mu\\mathrm{m}$",
   "$4.12\\ \\mathrm{mm}$",
   "$0.412\\ \\mathrm{mm}$",
   "$4.12\\ \\mu\\mathrm{m}$",
   "$1.65\\ \\mu\\mathrm{m}$",
   "$412\\ \\mu\\mathrm{m}$"
  ],
  "context": "Part of the 2018 Nobel Prize in Physics was awarded to the American scientist Arthur Ashkin for his pioneering work on optical trapping (optical tweezers). Optical tweezers use a focused laser beam to trap tiny particles; figure a is a sketch of one experimental optical-tweezers setup. A He–Ne laser emits light of wavelength $\\lambda=632.8\\ \\mathrm{nm}$, with beam diameter $D_1=1.5\\ \\mathrm{mm}$ and output power $P=30\\ \\mathrm{mW}$. To make the trapping more effective, a beam expander may be placed after the emitted laser beam. After reflection by a mirror, the laser beam enters a focusing objective of focal length $f=4.0\\ \\mathrm{mm}$, which focuses the beam into the distilled water in the sample cell. In the liquid in the sample cell there is a certain number of polystyrene spheres; a polystyrene sphere may be trapped when it passes through the focused laser spot. The diameter of the spheres is $D_b=2.0\\ \\mu\\mathrm{m}$ and their density is $\\rho_b=1.0\\times10^3\\ \\mathrm{kg\\,m^{-3}}$; the refractive index of the optical glass of the sample cell is $n_g=1.46$; the refractive index of the distilled water in the cell is $n_w=1.33$; the thickness of the glass at the bottom of the sample cell is $d=1.0\\ \\mathrm{mm}$; the distance from the outer surface of the cell bottom to the centre of the focusing objective is $a=2.0\\ \\mathrm{mm}$. The temperature during the experiment is $T=300\\ \\mathrm{K}$, the refractive index of air is $n_a=1.0$, the gravitational acceleration is $g=9.80\\ \\mathrm{m\\,s^{-2}}$, and the Boltzmann constant is $k_B=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}$.",
  "contextImages": [
   "assets/cpho2019-p6-img1.png",
   "assets/cpho2019-p6-img2.png"
  ]
 },
 {
  "id": 53,
  "topic": "☠️ Diablo · CPhO 2019 P5",
  "group": "2019-P5",
  "part": 3,
  "q": "The expanded beam (objective $f=4.0\\ \\mathrm{mm}$) is focused through the sample-cell bottom (glass $n_g=1.46$, thickness $d=1.0\\ \\mathrm{mm}$; water $n_w=1.33$; objective centre to outer glass surface $a=2.0\\ \\mathrm{mm}$; air $n_a=1.0$). In the paraxial approximation, the distance from the focused spot centre to the inner surface of the cell bottom is:",
  "options": [
   "$2.92\\ \\mathrm{mm}$",
   "$0.75\\ \\mathrm{mm}$",
   "$1.75\\ \\mathrm{cm}$",
   "$3.50\\ \\mathrm{mm}$",
   "$1.92\\ \\mathrm{mm}$",
   "$0.875\\ \\mathrm{mm}$",
   "$1.75\\ \\mathrm{mm}$",
   "$2.50\\ \\mathrm{mm}$",
   "$17.5\\ \\mathrm{mm}$",
   "$1.00\\ \\mathrm{mm}$"
  ]
 },
 {
  "id": 54,
  "topic": "☠️ Diablo · CPhO 2019 P5",
  "group": "2019-P5",
  "part": 4,
  "q": "Two beams in water ($n_w=1.33$) of powers $p_1=1.0\\ \\mathrm{mW}$, $p_2=2.0\\ \\mathrm{mW}$ refract through a polystyrene sphere, exiting at $\\pm15^\\circ$ to the $x$-axis (figure b model). The $x$-component of the optical force on the sphere, as a ratio to the sphere's weight ($gf=\\frac43\\pi(1.0\\times10^{-6})^3(1.0\\times10^3)(9.8)$), is:",
  "options": [
   "$2.73$",
   "$21.8$",
   "$5.45$",
   "$10.9$",
   "$1.09$",
   "$54.5$",
   "$28.0$",
   "$0.109$",
   "$109$",
   "$4.36$"
  ]
 },
 {
  "id": 55,
  "topic": "☠️ Diablo · CPhO 2019 P5",
  "group": "2019-P5",
  "part": 6,
  "q": "In the optical potential well $U(r)=-U_0(1-r^2/b^2)$ ($r\\le b$) with depth $U_0=78\\times10^{-3}\\ \\mathrm{eV}$ ($1\\ \\mathrm{eV}=1.602\\times10^{-19}\\ \\mathrm{J}$), a sphere of mass $m=4.19\\times10^{-15}\\ \\mathrm{kg}$ is trapped only if its speed is below the maximum trapping speed $v_m=\\sqrt{2U_0/m}$. That speed is:",
  "options": [
   "$2.44\\times10^{-2}\\ \\mathrm{m/s}$",
   "$4.88\\times10^{-3}\\ \\mathrm{m/s}$",
   "$2.44\\times10^{-3}\\ \\mathrm{mm/s}$",
   "$1.22\\times10^{-3}\\ \\mathrm{m/s}$",
   "$2.44\\times10^{-3}\\ \\mathrm{m/s}$",
   "$2.44\\times10^{-4}\\ \\mathrm{m/s}$",
   "$7.32\\times10^{-3}\\ \\mathrm{m/s}$",
   "$\\sqrt2\\times2.44\\times10^{-3}\\ \\mathrm{m/s}$",
   "$1.72\\times10^{-3}\\ \\mathrm{m/s}$",
   "$2.44\\times10^{3}\\ \\mathrm{m/s}$"
  ]
 },
 {
  "id": 56,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 3,
  "q": "The Sun radiates total power $W_S=4\\pi S_{SE}^2 I$ with $I=1.37\\times10^3\\ \\mathrm{W/m^2}$ at Earth, $S_{SE}=1.5\\times10^{11}\\ \\mathrm{m}$, solar radius $R_S=D/2$ with $D=\\Phi S_{SE}$, $\\Phi=1/105$, $\\sigma=5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}K^{-4}}$. The Sun's surface temperature is:",
  "options": [
   "$1.45\\times10^3\\ \\mathrm{K}$",
   "$5.8\\times10^{2}\\ \\mathrm{K}$",
   "$5.8\\times10^{3}\\ \\mathrm{K}$",
   "$2.9\\times10^{3}\\ \\mathrm{K}$",
   "$1.45\\times10^{4}\\ \\mathrm{K}$",
   "$5.8\\times10^{4}\\ \\mathrm{K}$",
   "$1.16\\times10^{4}\\ \\mathrm{K}$",
   "$3.5\\times10^{3}\\ \\mathrm{K}$",
   "$580\\ \\mathrm{K}$",
   "$2.9\\times10^{4}\\ \\mathrm{K}$"
  ],
  "partLabel": "(3)(iv)"
 },
 {
  "id": 57,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 4,
  "q": "Using Earth's orbit ($S_{SE}=1.5\\times10^{11}\\ \\mathrm{m}$, $T_E=365\\ \\mathrm{d}$, $G=6.67\\times10^{-11}$ SI) in $M_S=4\\pi^2S_{SE}^3/(GT_E^2)$: the mass of the Sun is:",
  "options": [
   "$2.0\\times10^{29}\\ \\mathrm{kg}$",
   "$2.0\\times10^{31}\\ \\mathrm{kg}$",
   "$4.0\\times10^{30}\\ \\mathrm{kg}$",
   "$2.0\\times10^{30}\\ \\mathrm{kg}$",
   "$1.0\\times10^{30}\\ \\mathrm{kg}$",
   "$5.0\\times10^{29}\\ \\mathrm{kg}$",
   "$2.0\\times10^{28}\\ \\mathrm{kg}$",
   "$8.0\\times10^{30}\\ \\mathrm{kg}$",
   "$6.67\\times10^{30}\\ \\mathrm{kg}$",
   "$3.0\\times10^{30}\\ \\mathrm{kg}$"
  ],
  "partLabel": "(4)(i)"
 },
 {
  "id": 58,
  "topic": "☠️ Diablo · CPhO 2019 P2",
  "group": "2019-P2",
  "part": 3,
  "q": "For the same half-cylinder (length $l$, radii $a,b$, sector angle $\\theta_0$, $\\varepsilon_{r1}$): the capacitance $C_1$ of dielectric region 1 ($0\\le\\varphi<\\theta_0$) is:",
  "options": [
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l}{\\theta_0}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l}{\\pi-\\theta_0}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0\\theta_0}{l}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l}{\\theta_0}\\cdot\\frac{b-a}{a}$",
   "$\\frac{\\varepsilon_0l}{\\theta_0}\\ln\\frac{b}{a}$",
   "$2\\frac{\\varepsilon_{r1}\\varepsilon_0l}{\\theta_0}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l}{\\theta_0}\\ln\\frac{a}{b}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l(b-a)}{\\theta_0}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0}{l\\theta_0}\\ln\\frac{b}{a}$",
   "$\\frac{\\varepsilon_{r1}\\varepsilon_0l^2}{\\theta_0}\\ln\\frac{b}{a}$"
  ]
 },
 {
  "id": 59,
  "topic": "☠️ Diablo · CPhO 2019 P5",
  "group": "2019-P5",
  "part": 5,
  "q": "Polystyrene spheres ($D_b=2.0\\ \\mu\\mathrm{m}$, $\\rho_b=1.0\\times10^3\\ \\mathrm{kg\\,m^{-3}}$) in distilled water at $T=300\\ \\mathrm{K}$ ($k_B=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}$). Their root-mean-square thermal speed is:",
  "options": [
   "$1.72\\times10^{-4}\\ \\mathrm{m/s}$",
   "$1.72\\times10^{-2}\\ \\mathrm{m/s}$",
   "$8.6\\times10^{-4}\\ \\mathrm{m/s}$",
   "$3.44\\times10^{-3}\\ \\mathrm{m/s}$",
   "$9.9\\times10^{-4}\\ \\mathrm{m/s}$",
   "$1.72\\ \\mathrm{m/s}$",
   "$2.98\\times10^{-3}\\ \\mathrm{m/s}$",
   "$1.72\\times10^{-3}\\ \\mathrm{m/s}$",
   "$6.9\\times10^{-3}\\ \\mathrm{m/s}$",
   "$4.3\\times10^{-4}\\ \\mathrm{m/s}$"
  ]
 },
 {
  "id": 60,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 1,
  "q": "From the Zhoubi Suanjing bamboo-pole method ($d=1\\ \\mathrm{cun}$, $L=8\\ \\mathrm{chi}$, $10\\ \\mathrm{cun}=1\\ \\mathrm{chi}$; Sun disc exactly fills the tube): the angular size $\\Phi=D/S_{SE}$ in radians is approximately:",
  "options": [
   "$1.25\\times10^{-3}$",
   "$1.25\\times10^{-1}$",
   "$6.25\\times10^{-3}$",
   "$2.50\\times10^{-2}$",
   "$1.25\\times10^{-2}$",
   "$8.00\\times10^{-3}$",
   "$1.25$",
   "$3.33\\times10^{-2}$",
   "$6.25\\times10^{-2}$",
   "$1.00\\times10^{-2}$"
  ],
  "context": "Looking up at the starry sky can awaken boundless imagination. With the progress of science and technology, our understanding of the universe keeps deepening; the solution of the puzzle of the missing neutrinos, the direct detection of gravitational waves and the recent photograph of a black hole have aroused a wide public interest in exploring the universe. How can mankind, with limited equipment, observe and study the vast universe and one of its important constituents, the stars? Is it possible for members of the public with a high-school physics background to understand quantitatively the internal and external properties of a star, such as its size, mass, age, lifetime, composition and energy-production mechanism? This problem takes the star on which we depend — the Sun — as an example and, following the historical development, builds up a model of the Sun step by step from simple to complex. Since the interior of the Sun cannot be observed directly, the model that is built must be checked from many sides — age, radius, surface temperature, energy output, neutrino flux and so on — and all these must be mutually consistent within one and the same model.\n\nThe radius of the Earth is $6370\\ \\mathrm{km}$; the gravitational constant is $G=6.67\\times10^{-11}\\ \\mathrm{N\\,m^2\\,kg^{-2}}$; the Stefan–Boltzmann constant is $\\sigma=5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}$; the Boltzmann constant is $k_B=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}$; the electron charge is $e=1.602\\times10^{-19}\\ \\mathrm{C}$; the electron mass is $m_e=0.51\\ \\mathrm{MeV}/c^2$; the proton mass is $m_p=938.3\\ \\mathrm{MeV}/c^2$; the deuteron mass is $m_D=1875.6\\ \\mathrm{MeV}/c^2$; the mass of the $^3\\mathrm{He}$ nucleus is $m_{^3\\mathrm{He}}=2808.4\\ \\mathrm{MeV}/c^2$; the mass of the $^4\\mathrm{He}$ nucleus is $m_{^4\\mathrm{He}}=3727.5\\ \\mathrm{MeV}/c^2$; the speed of light in vacuum is $c=3.00\\times10^8\\ \\mathrm{m\\,s^{-1}}$.",
  "contextImages": [
   "assets/cpho2019-p9-img1.png",
   "assets/cpho2019-p9-img2.png",
   "assets/cpho2019-p10-img1.png"
  ]
 },
 {
  "id": 61,
  "topic": "☠️ Diablo · CPhO 2020 P2",
  "group": "2020-P2",
  "part": 2,
  "q": "A conducting sphere radius $R_0$ sits in a uniform field $E_0$ (modelled by $\\pm Q$ at distance $r\\to\\infty$ on the field axis). The induced image dipole moment $p'$ at the sphere centre is:",
  "options": [
   "$2\\pi\\varepsilon_0E_0R_0^3$",
   "$4\\pi\\varepsilon_0E_0R_0^2$",
   "$16\\pi\\varepsilon_0E_0R_0^3$",
   "$0$",
   "$\\frac{4\\pi}{3}\\varepsilon_0E_0R_0^3$",
   "$\\frac{\\varepsilon_0E_0R_0^3}{4\\pi}$",
   "$4\\pi\\varepsilon_0E_0R_0^3$",
   "$4\\varepsilon_0E_0R_0^3$",
   "$8\\pi\\varepsilon_0E_0R_0^3$",
   "$\\pi\\varepsilon_0E_0R_0^3$"
  ]
 },
 {
  "id": 62,
  "topic": "☠️ Diablo · CPhO 2020 P2",
  "group": "2020-P2",
  "part": 3,
  "q": "A dipole $p_1=q\\,\\Delta l$ sits at distance $r\\gg\\Delta l$ from the centre of a conducting sphere radius $R_0$. The magnitude of its image dipole inside the sphere is:",
  "options": [
   "$\\frac{\\Delta l}{r}p_1$",
   "$(\\frac{R_0}{r})^3p_1$",
   "$(\\frac{R_0}{r})^2p_1$",
   "$2(\\frac{R_0}{r})^3p_1$",
   "$(\\frac{R_0}{r})^4p_1$",
   "$\\frac{R_0}{r}p_1$",
   "$(\\frac{R_0}{r})^5p_1$",
   "$\\frac12(\\frac{R_0}{r})^3p_1$",
   "$p_1$",
   "$(\\frac{r}{R_0})^3p_1$"
  ]
 },
 {
  "id": 63,
  "topic": "☠️ Diablo · CPhO 2020 P3",
  "group": "2020-P3",
  "part": 1,
  "q": "A two-level atom (ground energy $0$, excited $E_1$) is in thermal contact with a reservoir at $T$ ($p\\propto e^{-E/k_BT}$). The excited-state probability $p_1$ at equilibrium is:",
  "options": [
   "$p_1=\\frac{1}{1+e^{-E_1/k_BT}}$",
   "$p_1=e^{-E_1/k_BT}$",
   "$p_1=\\frac12$",
   "$p_1=\\frac{e^{-E_1/k_BT}}{1+e^{-E_1/k_BT}}$",
   "$p_1=\\frac{2e^{-E_1/k_BT}}{1+e^{-E_1/k_BT}}$",
   "$p_1=1-e^{-E_1/k_BT}$",
   "$p_1=\\frac{e^{-E_1/2k_BT}}{1+e^{-E_1/2k_BT}}$",
   "$p_1=\\frac{1-e^{-E_1/k_BT}}{2}$",
   "$p_1=\\frac{E_1}{k_BT}$",
   "$p_1=\\frac{1}{1+e^{E_1/k_BT}}$"
  ],
  "context": "A quantum heat engine is a heat engine that uses quantum matter as its working substance. The working principle of a quantum heat engine is described below, taking a two-level atomic system as an example. The mean energy of a two-level atom is defined as $\\langle E\\rangle=p_0E_0+p_1E_1$, where $E_0,p_0$ and $E_1,p_1$ denote the energy and the probability of the atom being in the ground state and in the excited state respectively. For simplicity assume $E_0=0$; during the cycle the energy difference between the excited state and the ground state is an adjustable parameter. The probability that the atom is in a state of energy $E$ obeys the Boltzmann distribution $p\\propto e^{-E/(k_BT)}$, where $T$ is the thermodynamic temperature and $k_B$ is Boltzmann’s constant. In a quasi-static process the change of the mean energy is $d\\langle E\\rangle=p_1dE_1+E_1dp_1$, where $p_1dE_1$ is the energy change caused by the change of the energy level, and corresponds to the work $dW$ done by the surroundings on the two-level atomic system; $E_1dp_1$ is the energy change caused by the change of the probability, and corresponds to the heat $dQ$ transferred by the surroundings to the two-level atomic system.",
  "contextImages": [
   "assets/cpho2020-p3-img1.png",
   "assets/cpho2020-p3-img2.png"
  ]
 },
 {
  "id": 64,
  "topic": "☠️ Diablo · CPhO 2020 P3",
  "group": "2020-P3",
  "part": 2,
  "q": "In the quantum Otto cycle (gaps $E_B$ hot, $E_C$ cold; $A\\to B$ isochoric heating, $B\\to C$ adiabatic with $p_1$ constant $=p_B$, $C\\to D$ isochoric cooling, $D\\to A$ adiabatic): the work done by the system during $B\\to C$ is:",
  "figureAlt": "Figure 2a from CPhO 2020: P-V Otto cycle diagram",
  "figureCaption": "Figure 2a (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$E_C(p_B-p_A)$",
   "$0$",
   "$(E_B-E_C)p_A$",
   "$-(E_B-E_C)p_B$",
   "$(E_B+E_C)p_B/2$",
   "$E_B(p_B-p_A)$",
   "$(E_C-E_B)p_B$",
   "$(E_B-E_C)(p_B-p_A)$",
   "$2(E_B-E_C)p_B$",
   "$(E_B-E_C)p_B$"
  ]
 },
 {
  "id": 65,
  "topic": "☠️ Diablo · CPhO 2020 P3",
  "group": "2020-P3",
  "part": 3,
  "q": "For the quantum Carnot engine with reservoirs at the Otto cycle's highest/lowest temperatures $T_h,T_l$, compared with the quantum Otto efficiency you computed in part (2): the Carnot efficiency $\\eta_{\\mathrm{Carnot}}$ is:",
  "options": [
   "$\\eta_{\\mathrm{Carnot}}>\\eta_{\\mathrm{Otto}}$ always",
   "$\\eta_{\\mathrm{Carnot}}=T_l/T_h$",
   "$\\eta_{\\mathrm{Carnot}}=0$",
   "$\\eta_{\\mathrm{Carnot}}=1-E_B/E_C$",
   "$\\eta_{\\mathrm{Carnot}}<\\eta_{\\mathrm{Otto}}$ always",
   "$\\eta_{\\mathrm{Carnot}}=2\\eta_{\\mathrm{Otto}}$",
   "$\\eta_{\\mathrm{Carnot}}=1-\\sqrt{T_l/T_h}$",
   "$\\eta_{\\mathrm{Carnot}}=\\eta_{\\mathrm{Otto}}^2$",
   "incomparable (different working substances)",
   "$\\eta_{\\mathrm{Carnot}}=1-T_l/T_h=\\eta_{\\mathrm{Otto}}$"
  ],
  "partLabel": "(3)(ii)"
 },
 {
  "id": 66,
  "topic": "☠️ Diablo · CPhO 2020 P4",
  "group": "2020-P4",
  "part": 2,
  "q": "Two coherent beams (frequency $f$, each at angle $\\alpha/2$ to the horizontal, particle velocity in their plane at angle $\\beta$ to the vertical, $v\\ll c$) scatter off the same moving particle into a detector whose current is proportional to received intensity. The beat (difference) frequency in the photocurrent is:",
  "figureAlt": "Figure 4b from CPhO 2020: dual-beam Doppler setup",
  "figureCaption": "Figure 4b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$\\frac{fv_n}{c}\\sin\\frac{\\alpha}{2}\\cos\\beta$",
   "$\\frac{2fv_n}{c}\\sin\\frac{\\alpha}{2}\\sin\\beta$",
   "$\\frac{2fv_n}{c}\\sin\\alpha\\cos\\beta$",
   "$\\frac{4fv_n}{c}\\sin\\frac{\\alpha}{2}\\cos\\beta$",
   "$\\frac{2fv_n}{c}\\sin\\frac{\\alpha}{2}\\cos\\beta$",
   "$0$ (pure DC)",
   "$\\frac{fv_n}{cn}\\sin\\frac{\\alpha}{2}\\cos\\beta$",
   "$\\frac{fv_n}{c}(\\cos\\theta_1+\\cos\\theta_2)$",
   "$\\frac{2fv_n}{c}$",
   "$\\frac{2fv_n}{c}\\cos\\frac{\\alpha}{2}\\sin\\beta$"
  ],
  "partLabel": "(2)(i)"
 },
 {
  "id": 67,
  "topic": "☠️ Diablo · CPhO 2020 P4",
  "group": "2020-P4",
  "part": 3,
  "q": "Two coherent parallel beams in medium ($\\lambda$ = wavelength in medium) cross symmetrically about the $X$ axis, each at $\\alpha/2$ to it, forming interference fringes in the crossing region. The bright-fringe spacing perpendicular to the beams' bisector plane is:",
  "options": [
   "$d=\\frac{\\lambda}{2\\tan(\\alpha/2)}$",
   "$d=\\frac{2\\lambda}{\\sin(\\alpha/2)}$",
   "$d=\\lambda$",
   "$d=\\frac{\\lambda}{4\\sin(\\alpha/2)}$",
   "$d=\\frac{\\lambda}{2\\cos(\\alpha/2)}$",
   "$d=\\frac{\\lambda}{\\sin(\\alpha/2)}$",
   "$d=\\frac{\\lambda\\sin(\\alpha/2)}{2}$",
   "$d=2\\lambda\\sin(\\alpha/2)$",
   "$d=\\frac{\\lambda}{2\\sin(\\alpha/2)}$",
   "$d=\\frac{\\lambda}{\\alpha}$"
  ],
  "partLabel": "(3)(i)"
 },
 {
  "id": 68,
  "topic": "☠️ Diablo · CPhO 2020 P5",
  "group": "2020-P5",
  "part": 1,
  "q": "An electron ($m_e$, charge $-e$) in a circularly polarized wave ($E_x=E_0\\cos(kz-2\\pi ft)$, $E_y=E_0\\cos(kz-2\\pi ft\\pm\\pi/2)$) in a magnetic field $B$ along propagation (wave's own $B$ neglected) gyrates with cyclotron radius $R_e$. For the polarization with $E_y$ leading by $+\\pi/2$ (upper sign in the solution's $\\mp$ convention below), $R_e$ is:",
  "options": [
   "$\\frac{eE_0}{2\\pi m_ef\\,(2\\pi f)}$",
   "$\\frac{m_e(2\\pi f)^2}{eE_0}$",
   "$\\frac{eE_0}{2\\pi m_e(f+eB/m_e)}$",
   "$\\frac{2\\pi m_ef\\cdot eE_0}{(2\\pi f)^2}$",
   "$\\frac{eE_0}{2\\pi m_ef}$",
   "$\\frac{eE_0}{2\\pi m_ef\\,(2\\pi f-eB/m_e)}$",
   "$\\infty$ (no gyration)",
   "$\\frac{eE_0}{m_e(2\\pi f)^2}$",
   "$\\frac{eE_0}{2\\pi m_ef\\,(2\\pi f+eB/m_e)}$",
   "$0$"
  ],
  "context": "In the vast cosmic space between the stars there is an interstellar medium. Under the action of cosmic rays the molecules of the interstellar medium lose part of their electrons and become positive ions, while the electrons wander freely outside, so that the medium is in a plasma state. A pulsar is a rapidly rotating neutron star with an extremely strong magnetic field; the electromagnetic radiation from it that is observed on the Earth is a pulse signal. Pulsar signals can be used for interstellar navigation and high-precision timekeeping; for this one must obtain the precise time of arrival of the pulse signal at the Earth and study the phase change and the dispersion of its electromagnetic radiation. The distance from a pulsar to the Earth is $d$; the mean number density of electrons in the interstellar medium is $n_e$ (of order $10^4\\ \\mathrm{m^{-3}}$). Assume there is a uniform static magnetic field $B$ in the medium (of order $10^{-10}\\ \\mathrm{T}$) whose direction is parallel to the propagation direction of the electromagnetic wave. The electron mass is $m_e$ and its charge is $-e$ ($e>0$); the permittivity of vacuum is $\\varepsilon_0$ and the speed of light in vacuum is $c$."
 },
 {
  "id": 69,
  "topic": "☠️ Diablo · CPhO 2020 P5",
  "group": "2020-P5",
  "part": 2,
  "q": "For the magnetized-plasma pulsar signal (electron density $n_e$, field $B$), the lowest frequency reaching Earth $f_{c\\mp}=\\frac{e}{4\\pi}\\left(\\sqrt{B^2/m_e^2+4n_ee^2/(\\varepsilon_0m_e^2)}\\pm B/m_e\\right)$. With $B=0$ this cutoff (the plasma frequency $f_p$) is:",
  "options": [
   "$f_p=\\frac{1}{2\\pi}\\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}}$",
   "$f_p=\\frac{1}{4\\pi}\\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}}$",
   "$f_p=\\frac{\\sqrt{n_e}e}{\\varepsilon_0m_e}$",
   "$f_p=\\frac{e}{2\\pi}\\sqrt{\\frac{n_e}{\\varepsilon_0m_e}}$",
   "$f_p=\\frac{1}{2\\pi}\\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e^2}}$",
   "$f_p=\\frac{1}{2\\pi}\\sqrt{\\frac{\\varepsilon_0m_e}{n_ee^2}}$",
   "$f_p=\\frac{ne^2}{2\\pi\\varepsilon_0m_e}$",
   "$f_p=\\sqrt{\\frac{n_ee^2}{4\\pi\\varepsilon_0m_e}}$",
   "$f_p=0$",
   "$f_p=\\frac{1}{2\\pi}\\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}}\\cdot2\\pi$"
  ]
 },
 {
  "id": 70,
  "topic": "☠️ Diablo · CPhO 2020 P5",
  "group": "2020-P5",
  "part": 4,
  "q": "Two components emitted together at frequency $f$ arrive at Earth with phase difference $\\Delta\\varphi\\equiv\\varphi_+−\\varphi_-$ after crossing distance $d$ of plasma ($n_e$, $B$; $f_p,f_B\\ll f$). $\\Delta\\varphi$ is:",
  "options": [
   "$\\frac{3e^2n_edB}{4\\pi^2\\varepsilon_0m_e^2cf^2}$",
   "$\\frac{e^3n_edB}{4\\pi^2\\varepsilon_0m_ecf^2}$",
   "$\\frac{3e^3n_edB}{4\\pi^2\\varepsilon_0m_e^2cf^2}$",
   "$\\frac{3e^3n_ed}{4\\pi^2\\varepsilon_0m_e^2cf^2}$ (no $B$)",
   "$\\frac{6\\pi d}{c}\\cdot\\frac{f_B}{f_p^2f^2}$",
   "$0$ (no phase difference)",
   "$\\frac{6\\pi d}{c}\\cdot\\frac{f_p^2f_B}{f^2}$",
   "$\\frac{3e^3n_edB}{4\\pi^2\\varepsilon_0m_e^2cf}$",
   "$\\frac{e^3n_edB}{8\\pi^2\\varepsilon_0m_e^2cf^2}$",
   "$2\\pi fd/c$"
  ]
 },
 {
  "id": 71,
  "topic": "☠️ Diablo · CPhO 2020 P6",
  "group": "2020-P6",
  "part": 2,
  "q": "A charged particle moves at speed $v>c/n$ in a medium of refractive index $n$. The Cherenkov radiation angle $\\theta$ between the radiation direction and the particle's motion is:",
  "options": [
   "$\\theta=\\arccos\\frac{nv}{c}$",
   "$\\theta=\\frac{c}{nv}$ (radians, always)",
   "$\\theta=\\arccos\\frac{c}{nv}$",
   "$\\theta=\\arcsin\\frac{nv}{c}$",
   "$\\theta=\\arccos\\frac{v}{nc}$",
   "$\\theta=\\arcsin\\frac{c}{nv}$",
   "$\\theta=\\arctan\\frac{c}{nv}$",
   "$\\theta=\\arccos\\frac{nv}{c}\\cdot\\frac12$",
   "$\\theta=0$",
   "$\\theta=90^\\circ$"
  ]
 },
 {
  "id": 72,
  "topic": "☠️ Diablo · CPhO 2020 P6",
  "group": "2020-P6",
  "part": 3,
  "q": "In the differential Cherenkov counter of figure 6b (spherical mirror radius $R$, focal length $f=R/2$), for small Cherenkov angle $\\theta$ the light ring radius $r$ on the focal plane is:",
  "figureAlt": "Figure 6b from CPhO 2020: differential Cherenkov counter with spherical mirror and annular aperture",
  "figureCaption": "Figure 6b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$r=\\frac{R}{2}\\sqrt{(nv/c)^2-1}$",
   "$r=\\frac{R}{4}\\sqrt{(nv/c)^2-1}$",
   "$r=f\\theta$",
   "$r=R\\theta$",
   "$r=R\\sqrt{(nv/c)^2-1}$",
   "$r=\\frac{R}{2}\\sqrt{1-(c/nv)^2}$",
   "$r=0$",
   "$r=R/2\\cdot(nv/c)$",
   "$r=\\frac{R}{2}\\tan\\theta$ with $\\cos\\theta=c/(nv)$",
   "$r=\\frac{R}{2}\\frac{c}{nv}$"
  ]
 },
 {
  "id": 73,
  "topic": "☠️ Diablo · CPhO 2020 P7",
  "group": "2020-P7",
  "part": 1,
  "q": "For the empty qi vessel (figure 7b; $R_1=R$, $R_2=\\sqrt3R$, offset $t=0.3R$; suspension point $Q$ at $(-R/10,\\,2\\sqrt3R/11)$; vessel COM coordinates are yours from part (1)): the tilt angle of the $Z$ axis from vertical in freehanging equilibrium is:",
  "figureAlt": "Figure 7b from CPhO 2020: qi vessel section with axes and radii",
  "figureCaption": "Figure 7b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$120^\\circ$",
   "$90^\\circ$",
   "$40.5^\\circ$",
   "$13.5^\\circ$",
   "$30.0^\\circ$",
   "$0.707^\\circ$",
   "$49.5^\\circ$",
   "$4.05^\\circ$",
   "$60.0^\\circ$",
   "$81.1^\\circ$"
  ],
  "partLabel": "(1)(ii)"
 },
 {
  "id": 74,
  "topic": "☠️ Diablo · CPhO 2020 P7",
  "group": "2020-P7",
  "part": 2,
  "q": "For the same empty qi vessel oscillating about its equilibrium tilt (suspension-point axis moment of inertia $I$, COM-to-suspension distance $d$, vessel mass $m_{qi}$): the small-oscillation angular frequency is $\\omega=0.1226\\sqrt{g/R}$, i.e. numerically $\\omega\\approx0.1226\\sqrt{g/R}$. For $g=9.80\\ \\mathrm{m/s^2}$ and $R$ as the vessel radius unit, $\\omega$ in units of $\\sqrt{g/R}$ is:",
  "options": [
   "$12.26$",
   "$0.613$",
   "$0.245$",
   "$0.0613$",
   "$1.226$",
   "$0.1226\\times\\sqrt{9.8}$",
   "$1.00$",
   "$0.01226$",
   "$0.1226$",
   "$2.45$"
  ]
 },
 {
  "id": 75,
  "topic": "☠️ Diablo · CPhO 2020 P7",
  "group": "2020-P7",
  "part": 3,
  "q": "Water is poured slowly into the qi vessel ($\\rho_1=3\\rho_2$ vessel/water, geometry of figure 7b). The water-surface height $h$ above the vessel bottom at which the vessel stands upright is:",
  "options": [
   "$h=0.124R$",
   "$h=2.47R$",
   "$h=1.00R$",
   "$h=2R$",
   "$h=0.50R$",
   "$h=1.24\\ \\mathrm{cm}$ (for any $R$)",
   "$h=R$",
   "$h=3R$",
   "$h=0.62R$",
   "$h=1.24R$"
  ]
 },
 {
  "id": 76,
  "topic": "☠️ Diablo · CPhO 2020 P7",
  "group": "2020-P7",
  "part": 4,
  "q": "The critical condition for the qi vessel to 'topple when brimful' (as $h$ increases past the upright point) is:",
  "options": [
   "COM reaches the vessel axis $Z'$",
   "$x_{Ct}=0$ at full volume",
   "$\\rho_2h=\\rho_1t$",
   "vessel mass exceeds water mass",
   "water surface passes $h=2R$",
   "$h$ reaches the rim $l$",
   "never — it remains stable",
   "buoyancy exceeds weight",
   "total COM rising above the suspension point: $z_{CH}=z_Q$ with $x_{CH}=-x_Q$",
   "friction at suspension vanishes"
  ]
 },
 {
  "id": 77,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 3,
  "q": "Earth receives solar power $W_{\\mathrm{tot}}=\\pi R_E^2 I$ ($R_E=6370$ km, $I=1.37\\times10^3\\ \\mathrm{W/m^2}$), while humanity consumes $E_{\\mathrm{cons}}\\approx3\\times10^{20}\\ \\mathrm{J/yr}$. The ratio of yearly solar energy received by Earth to yearly human consumption is approximately:",
  "options": [
   "$6.2\\times10^{3}$",
   "$1.6\\times10^{6}$",
   "$1.6\\times10^{5}$",
   "$1.6\\times10^{3}$",
   "$1.6\\times10^{-4}$",
   "$1.6\\times10^{4}$",
   "$1.0\\times10^{4}$",
   "$5.5\\times10^{3}$",
   "$16$",
   "$1.6\\times10^{2}$"
  ],
  "partLabel": "(3)(ii)"
 },
 {
  "id": 78,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 4,
  "q": "If the Sun's energy came from burning coal ($4\\times3.6\\times10^6\\ \\mathrm{J}$ per kg, luminosity $W_S=4\\pi S_{SE}^2I\\approx3.87\\times10^{26}\\ \\mathrm{W}$, $M_\\odot=2.0\\times10^{30}\\ \\mathrm{kg}$): how long could it shine?",
  "options": [
   "$240$ years",
   "$5.0\\times10^{9}\\ \\mathrm{years}$",
   "$2.4\\times10^{2}$ years",
   "$7.4\\times10^{10}$ years",
   "$1.0\\times10^{6}$ years",
   "$2.4\\times10^{4}$ years",
   "$2.4\\times10^{5}\\ \\mathrm{years}$",
   "$2.4\\times10^{3}$ years",
   "$2.4\\times10^{7}$ years",
   "$2.4\\times10^{5}$ years"
  ],
  "partLabel": "(4)(ii)"
 },
 {
  "id": 79,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 5,
  "q": "Net fusion (4 protons → $^4$He + 2 positrons, positrons annihilate with plasma electrons; neutrinos neglected): masses $m_p=938.3$, $m_{^4\\mathrm{He}}=3727.5$, $m_e=0.51$ (MeV/$c^2$). Energy released per helium nucleus formed is approximately:",
  "options": [
   "$6.7\\ \\mathrm{MeV}$",
   "$153\\ \\mathrm{MeV}$",
   "$25.7\\ \\mathrm{MeV}$",
   "$0.67\\ \\mathrm{MeV}$",
   "$26.7\\ \\mathrm{MeV}$",
   "$53.4\\ \\mathrm{MeV}$",
   "$1.02\\ \\mathrm{MeV}$",
   "$14.9\\ \\mathrm{MeV}$",
   "$26.7\\ \\mathrm{keV}$",
   "$13.4\\ \\mathrm{MeV}$"
  ]
 },
 {
  "id": 80,
  "topic": "☠️ Diablo · CPhO 2020 P4",
  "group": "2020-P4",
  "part": 2,
  "q": "For the dual-beam Doppler setup (two scattered fields $E_1,E_2$ of amplitude $E_0$ reaching a photodetector with current proportional to intensity, constant $k$; detector responds only between $10^2$ and $10^7$ Hz): the delivered photocurrent $i(t)$ is:",
  "figureAlt": "Figure 4b from CPhO 2020: dual-beam Doppler setup with photodetector",
  "figureCaption": "Figure 4b (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$i(t)=kE_0^2\\cos(2\\pi\\Delta f_Dt+\\phi_1-\\phi_2)$",
   "$i(t)=2kE_0\\cos(2\\pi ft)$",
   "$i(t)=kE_0^2[1+\\cos(2\\pi(f+\\Delta f)t)]$",
   "$i(t)=kE_0^2(e^{2\\pi\\Delta f_Dt})$",
   "$i(t)=0$",
   "$i(t)=kE_0\\cos(2\\pi\\Delta f_Dt+\\phi_1-\\phi_2)$",
   "$i(t)=kE_0^2\\cos^2(2\\pi ft)$",
   "$i(t)=kE_0^2\\sin(2\\pi\\Delta f_Dt)$",
   "$i(t)=2kE_0^2\\cos(2\\pi\\Delta f_Dt)$",
   "$i(t)=kE_0^2\\cos(4\\pi\\Delta f_Dt+\\phi_1-\\phi_2)$"
  ],
  "partLabel": "(2)(ii)"
 },
 {
  "id": 81,
  "topic": "☠️ Diablo · CPhO 2020 P4",
  "group": "2020-P4",
  "part": 3,
  "q": "A particle crosses the interference fringes of part (3)'s crossing beams (fringe spacing $d=\\lambda/[2\\sin(\\alpha/2)]$, velocity component $v\\cos\\beta$ along the fringe normal): the frequency of the scattered-light pulses as it moves fringe to fringe is:",
  "options": [
   "$f_D=\\frac{2fv_n}{c}\\sin\\frac\\alpha2\\cos\\beta$",
   "$f_D=\\frac{fv_n}{c}\\sin\\frac\\alpha2\\cos\\beta$",
   "$f_D=\\frac{2fv_n}{c}\\cos\\frac\\alpha2\\sin\\beta$",
   "$f_D=\\frac{v\\cos\\beta}{2d}$",
   "$f_D=\\frac{2v_n}{\\lambda}\\sin\\frac\\alpha2\\cos\\beta$ (no $c/f$ conversion)",
   "$f_D=0$",
   "$f_D=\\frac{4fv_n}{c}\\sin\\frac\\alpha2\\cos\\beta$",
   "$f_D=\\frac{2fv_n}{cn}\\sin\\frac\\alpha2\\cos\\beta\\times n$",
   "$f_D=f\\sin\\frac\\alpha2$",
   "$f_D=\\frac{c}{2d\\sin(\\alpha/2)}$"
  ],
  "partLabel": "(3)(ii)"
 },
 {
  "id": 82,
  "topic": "☠️ Diablo · CPhO 2018 P1",
  "group": "2018-P1",
  "part": 1,
  "q": "A hemisphere (radius $R$, mass $M$) rests on a smooth table; a uniform ball (mass $m$, radius $r$, $I=\\frac25mr^2$) rolls without slipping from the top, centre-line angle $\\theta$ from vertical, system horizontal momentum and mechanical energy conserved (frictionless table). The hemisphere speed $V_M$ at angular position $\\theta_1$ satisfies:",
  "image": "assets/cpho2018-p1-img1.png",
  "figureAlt": "Figure from CPhO 2018 Problem 1: hemisphere on table with ball at angle theta",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$V_M^2=\\frac{10m^2g(R+r)(1-\\cos\\theta_1)\\cos^2\\theta_1}{(M+m)[7M+(5\\sin^2\\theta_1+2)m]}$",
   "$V_M^2=\\frac{10mg(R+r)(1-\\cos\\theta_1)}{M+m}$",
   "$V_M^2=\\frac{mg(R+r)(1-\\cos\\theta_1)\\cos^2\\theta_1}{M+m}$",
   "$V_M^2=\\frac{5m^2g(R+r)(1-\\cos^2\\theta_1)}{(M+m)[7M+(5\\sin^2\\theta_1+2)m]}$",
   "$V_M^2=\\frac{2mg(R+r)(1-\\cos\\theta_1)}{M}$",
   "$V_M^2=\\frac{10mg(R+r)\\sin^2\\theta_1}{7M+2m}$",
   "$V_M^2=\\frac{10m^2g(R+r)(1-\\cos\\theta_1)}{(M+m)[7(M+m)-5m\\cos^2\\theta_1]}$",
   "$V_M^2=\\frac{10m^2g(R+r)(1-\\cos\\theta_1)\\cos^2\\theta_1}{7M+(5\\sin^2\\theta_1+2)m}$",
   "$V_M^2=\\frac{5mg(R+r)(1-\\cos\\theta_1)\\cos^2\\theta_1}{7(M+m)}$",
   "$V_M^2=\\frac{10m^2gR(1-\\cos\\theta_1)\\cos^2\\theta_1}{(M+m)[7M+(5\\sin^2\\theta_1+2)m]}$"
  ],
  "context": "As shown in the figure, a hemisphere of radius $R$ and mass $M$ rests on a smooth horizontal table. A uniform small ball of mass $m$ and radius $r$ sits at the top of the hemisphere. At some instant the ball receives a tiny disturbance and starts to move from rest along the surface of the hemisphere. During the motion the position of the ball relative to the hemisphere is described by the angular position $\\theta$, the angle between the line joining the two centres and the vertical direction. The moment of inertia of the ball about its symmetry axis is $\\frac{2}{5}mr^2$. The coefficient of kinetic friction between the ball and the hemisphere is $\\mu$; assume the maximum static friction equals the sliding friction. The magnitude of the gravitational acceleration is $g$.",
  "contextImages": [
   "assets/cpho2018-p1-img1.png"
  ]
 },
 {
  "id": 83,
  "topic": "☠️ Diablo · CPhO 2018 P2",
  "group": "2018-P2",
  "part": 1,
  "q": "Parallel plates 1,2 (area $S$, separation $d$) are wired to source $U$; an uncharged thin conducting plate 3 (mass $m$, same size) sits on plate 2 in contact, at height $x$ above plate 2 in the figure's moment (fields $E_1$ upper gap, $E_2$ lower gap; total $ \\varepsilon_0(E_1-E_2)$ fixed by charge conservation, $E_2x+E_1(d-x)=U$). The upward electric force on plate 3 is:",
  "image": "assets/cpho2018-p2-img1.png",
  "figureAlt": "Figure from CPhO 2018 Problem 2: capacitor plates 1,2,3 circuit",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$F_e=\\frac{\\varepsilon_0SU^2}{d^3}(2x+d)$",
   "$F_e=\\frac{\\varepsilon_0SU^2}{2d}$",
   "$F_e=\\frac{\\varepsilon_0SU}{2d^3}(2x+d)$",
   "$F_e=\\frac{\\varepsilon_0SU^2}{2d^3}(2d-x)$",
   "$F_e=\\frac{\\varepsilon_0S U^2}{2d^2}$ (constant)",
   "$F_e=\\frac{\\varepsilon_0SU^2}{2d^3}(d-x)$",
   "$F_e=\\frac{\\varepsilon_0SU^2}{2d^3}(2x+d)$",
   "$F_e=\\frac{\\varepsilon_0SU^2x}{d^3}$",
   "$F_e=\\frac{\\varepsilon_0S(E_1^2+E_2^2)}{2}$ unsimplified",
   "$F_e=-\\frac{\\varepsilon_0SU^2}{2d^3}(2x+d)$"
  ],
  "context": "The plates 1 and 2 of a parallel-plate capacitor both have area $S$; they are fixed horizontally and the distance between them is $d$. They are connected in the circuit shown in the figure; the electromotive force of the source is denoted by $U$. An uncharged thin conducting plate 3, of mass $m$, has the same size as the capacitor plates. Plate 3 lies flat directly on top of plate 2 and is in good electrical contact with plate 2. The whole system is placed in a vacuum chamber; the permittivity of vacuum is $\\varepsilon_0$. After the key $K$ is closed, plate 3 collides with plates 1 and 2 in turn and moves up and down repeatedly. Assume that the electric field between any two conducting plates may be regarded as uniform; that the resistance of the wires and the internal resistance of the source are small enough that the charging and discharging times can be neglected; that after plate 3 collides with plate 1 or plate 2 electrostatic equilibrium is reached immediately, in an extremely short time; and that all collisions are perfectly inelastic. The magnitude of the gravitational acceleration is $g$.",
  "contextImages": [
   "assets/cpho2018-p2-img1.png"
  ],
  "partLabel": "(1)(i)"
 },
 {
  "id": 84,
  "topic": "☠️ Diablo · CPhO 2018 P3",
  "group": "2018-P3",
  "part": 1,
  "q": "A rope (linear density $\\lambda$) passes over a fixed pulley (radius $R$, axle height $L$); at $t=0$ the pulley rotates counterclockwise at constant $\\omega$, rope ends stay on the ground, vertical runs of length $L$ on both sides (left side taken downward-positive, rope element fed in from the pulley / dropped to ground at speed $v=\\omega R$). The tension $T_1$ at the top of the left vertical run satisfies:",
  "image": "assets/cpho2018-p3-img1.png",
  "figureAlt": "Figure from CPhO 2018 Problem 3: rope over driven pulley between ground piles",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$T_1=\\lambda L\\omega R$",
   "$T_1=\\lambda L\\left(g-\\frac{dv}{dt}\\right)$",
   "$T_1=\\lambda v^2$",
   "$T_1=\\lambda Lg+\\lambda v^2$",
   "$T_1=\\lambda Lg-\\lambda v^2$",
   "$T_1=2\\lambda Lg$",
   "$T_1=\\lambda R\\omega^2$",
   "$T_1=\\lambda Lg$",
   "$T_1=\\lambda L\\left(g+\\frac{dv}{dt}\\right)$",
   "$T_1=0$"
  ],
  "context": "As shown in the figure, an inextensible soft thin rope of linear mass density $\\lambda$ passes over a disc-shaped fixed pulley. The radius of the pulley is $R$ and its axle is at the height $L$ above the ground. The system is initially at rest. At $t=0$ the pulley begins to rotate counterclockwise with the constant angular velocity $\\omega$, and the rope, driven by the pulley, starts to move. The coefficient of kinetic friction between the rope and the pulley is $\\mu$. During the motion the rope on both sides of the pulley may always be regarded as vertical, neither end of the rope leaves the ground, and the rope lying on the ground may be regarded as concentrated at one point. The magnitude of the gravitational acceleration is $g$. Denote by $T_1$ and $T_2$ the magnitudes of the tension of the rope at the points where it is tangent to the left and to the right side of the pulley, respectively.",
  "contextImages": [
   "assets/cpho2018-p3-img1.png"
  ]
 },
 {
  "id": 86,
  "topic": "☠️ Diablo · CPhO 2018 P5",
  "group": "2018-P5",
  "part": 2,
  "q": "Molecules ($m$) leak through a small hole from an adiabatic container (equilibrium Maxwellian at $T$ inside; $v_x$ = hole-normal component). The mean kinetic energy of the molecules that actually escape is:",
  "options": [
   "$3k_BT$",
   "$\\frac12k_BT$",
   "$\\frac32k_BT$",
   "$\\frac{7}{2}k_BT$",
   "$\\infty$",
   "$2k_BT$",
   "$0$",
   "$\\frac52k_BT$",
   "$4k_BT$",
   "$k_BT$"
  ]
 },
 {
  "id": 87,
  "topic": "☠️ Diablo · CPhO 2018 P6",
  "group": "2018-P6",
  "part": 1,
  "q": "Light crosses from medium 1 ($n_1>0$) into a negative-index medium 2 ($n_2<0$, optical path negative in medium 2). With refraction angle signed according to the same-side convention, Snell's law in medium 2 gives $\\sin\\theta_2$ as:",
  "image": "assets/cpho2018-p5-img1.png",
  "figureAlt": "Figure 1a/1b from CPhO 2018 Problem 6: wavelets at an interface with negative refraction",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$\\sin\\theta_2=\\frac{n_1}{|n_2|}\\sin\\theta_1$ (same side as usual)",
   "$\\sin\\theta_2=0$",
   "$\\sin\\theta_2=-\\sin\\theta_1$ for all $n$",
   "$\\theta_2=\\theta_1$",
   "$\\theta_2=-\\theta_1$ always",
   "$\\sin\\theta_2=\\frac{n_1n_2}{\\sin\\theta_1}$",
   "$\\sin\\theta_2=-\\frac{n_1}{n_2}\\sin\\theta_1$",
   "$\\sin\\theta_2=\\frac{n_1}{n_2}\\sin\\theta_1$",
   "$\\sin\\theta_2=-\\frac{n_2}{n_1}\\sin\\theta_1$",
   "$\\sin\\theta_2=\\frac{n_2}{n_1}\\sin\\theta_1$"
  ],
  "context": "The refractive index $n$ of a medium can be greater than $0$ and can also be less than $0$. A medium with $n<0$ is called a negative-refraction medium. When light propagates inside a negative-refraction medium its optical path is negative (the way the phase changes with the propagation distance is opposite to that in a medium with positive refractive index). If we define the refraction angle to be negative when the refracted ray and the incident ray lie on the same side of the normal to the interface, then it can be proved that the law of refraction still holds when there is a negative-refraction medium on either side of the interface, i.e. $n_1\\sin\\theta_1=n_2\\sin\\theta_2$, where both $n_1$ and $n_2$ may be greater than $0$ or less than $0$, and $\\theta_2$ is the refraction angle.",
  "contextImages": [
   "assets/cpho2018-p5-img1.png",
   "assets/cpho2018-p5-img2.png"
  ]
 },
 {
  "id": 88,
  "topic": "☠️ Diablo · CPhO 2018 P7",
  "group": "2018-P7",
  "part": 3,
  "q": "A quasi-particle (charge $q$, effective mass $m$) has kinetic energy $K=p^2/(2m)+\\alpha p$ ($\\alpha>0$ constant, $p=|\\mathbf p|$). Its speed as a function of $K$ is $v=\\sqrt{\\alpha^2+2K/m}$ — evaluate $v$ for $K=0$ (zero kinetic energy quasi-particle):",
  "options": [
   "$v=\\sqrt{\\alpha}$",
   "$v=\\alpha^2$",
   "$v=1/\\alpha$",
   "$v=\\alpha/2$",
   "$v=\\alpha/m$",
   "$v=0$",
   "$v=2\\alpha$",
   "$v=m\\alpha$",
   "$v=\\alpha$",
   "$v=\\sqrt{2}\\alpha$"
  ]
 },
 {
  "id": 89,
  "topic": "☠️ Diablo · CPhO 2018 P8",
  "group": "2018-P8",
  "part": 3,
  "q": "One-dimensional blackbody radiation (lab frame) strikes a totally reflecting mirror moving uniformly at $v$ away from the incoming radiation, held by resistance $F$ (total system energy+momentum conserved, photon $E/p=c$). The fraction $\\eta$ of incident photon energy converted to work against $F$ is:",
  "options": [
   "$\\eta=0$",
   "$\\eta=1-\\frac{v}{c}$",
   "$\\eta=\\frac{v}{c}$",
   "$\\eta=\\frac{v}{c+v}$",
   "$\\eta=\\frac{c+v}{2v}$",
   "$\\eta=\\frac{2v}{c+v}$",
   "$\\eta=\\frac{2v}{c-v}$",
   "$\\eta=1$",
   "$\\eta=\\frac{c-v}{c+v}$",
   "$\\eta=\\frac{v^2}{c^2}$"
  ]
 },
 {
  "id": 90,
  "topic": "☠️ Diablo · CPhO 2018 P5",
  "group": "2018-P5",
  "part": 1,
  "q": "Gas (number density $n$, temperature $T$, molecular mass $m$, Maxwellian $f(v_x)$ for the hole-normal component) leaks through a small hole of area $S$ in an adiabatic container in vacuum, staying in equilibrium inside. The number of molecules leaving per unit time per unit area is:",
  "options": [
   "$n\\sqrt{\\frac{k_CT}{2\\pi m}}$",
   "$n\\sqrt{\\frac{2k_BT}{\\pi m}}$",
   "$\\frac{n}{\\sqrt{2\\pi m k_BT}}$",
   "$\\frac{S}{V}n\\sqrt{k_BT/(2\\pi m)}$",
   "$n\\sqrt{\\frac{\\pi k_BT}{2m}}$",
   "$\\frac{n\\bar v}{4}$ with $\\bar v=\\sqrt{8k_BT/(\\pi m)}$ — same value, different form",
   "$\\frac{n}{2}\\sqrt{\\frac{k_BT}{2\\pi m}}$",
   "$n\\sqrt{\\frac{k_BT}{2\\pi m}}$",
   "$n\\sqrt{\\frac{k_BT}{2\\pi m}}\\cdot2$",
   "$n\\sqrt{2\\pi k_BT/m}$"
  ],
  "context": "A container with adiabatic thin walls and mass $M$ is in outer space, far from any other celestial body (space may be regarded as vacuum). Observed in a certain inertial frame, the initial velocity of the container is zero. The volume of the container is $V$; it is filled with a monatomic ideal gas whose initial number of molecules is $N_0$ and whose molecular mass is $m$; the initial temperature of the gas is $T_0$. At $t=0$ a small hole of area $S$ appears in the wall of the container. Because gas leaks out of the hole the container begins to move, but it does not rotate. Assume the hole is small enough that the gas in the container stays in equilibrium throughout the leaking process. The Maxwell distribution function of the component $v_x$ of the molecular velocity along the $x$ direction is $f(v_x)=\\sqrt{\\frac{m}{2\\pi kT}}\\exp\\!\\left(-\\frac{mv_x^2}{2kT}\\right)$ ($k$ is the Boltzmann constant). During the leaking process, find:\n\nThe following integral formulas are given: $\\int_0^\\infty xe^{-Ax^2}dx=\\frac{1}{2A}$, $\\int_0^\\infty x^2e^{-Ax^2}dx=\\frac{1}{4}\\sqrt{\\frac{\\pi}{A^3}}$, $\\int_0^\\infty x^3e^{-Ax^2}dx=\\frac{1}{2A^2}$."
 },
 {
  "id": 91,
  "topic": "☠️ Diablo · CPhO 2018 P5",
  "group": "2018-P5",
  "part": 3,
  "q": "The same leaking-gas container ($V$, hole $S$, initially $N_0$ molecules at $T_0$; escaping molecules carry the mean energy found in part (2) relative to the container, system momentum+energy conserved, hole along $x$): the gas temperature at time $t$ is:",
  "options": [
   "$T=T_0\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-6}$",
   "$T=T_0\\left(1+\\frac{S}{6V}\\sqrt{\\frac{2\\pi m}{k_BT_0}}\\,t\\right)^{-2}$",
   "$T=T_0\\left(1+\\frac{S}{3V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-2}$",
   "$T=T_0\\left(1-\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{2}$",
   "$T\\propto N^{2/3}$ (no $t$ dependence)",
   "$T=T_0\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-2}$",
   "$T=T_0\\left(1+\\frac{S}{V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-2}$",
   "$T=T_0e^{-St/V\\sqrt{k_BT_0/(2\\pi m)}}$",
   "$T=T_0\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-1}$",
   "$T=T_0(N/N_0)^{1/3}$ with $N=N_0(1+\\frac{S}{6V}\\sqrt{k_BT_0/(2\\pi m)}t)^{-6}$ — same value, different form"
  ]
 },
 {
  "id": 92,
  "topic": "☠️ Diablo · CPhO 2018 P5",
  "group": "2018-P5",
  "part": 4,
  "q": "For the same container ($M\\gg N_0m$, container mass $M$, initially at rest in inertial frame, hole along $x$; mean escaping $x$-speed $\\bar v_x=\\sqrt{\\pi k_BT/(2m)}$ from part (3)'s bookkeeping): the magnitude of the container velocity at time $t$ is approximately:",
  "options": [
   "$u(t)\\approx\\frac{6N_0}{7M}\\sqrt{\\frac{mk_BT_0}{2\\pi}}\\left[1-\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-7}\\right]$",
   "$u(t)\\approx\\frac{N_0}{M}\\sqrt{\\frac{k_BT_0}{2m}}\\,t\\cdot\\frac{S}{V}$",
   "$u(t)=0$ (no net motion)",
   "$u(t)\\approx\\frac{6N_0}{7M}\\sqrt{\\frac{\\pi mk_BT_0}{2}}\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-7}$",
   "$u(t)\\approx\\frac{6}{7M}\\sqrt{\\frac{\\pi mk_BT_0}{2}}N_0^{7/6}\\left[\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-7}-1\\right]$",
   "$u(t)\\approx\\frac{7}{6}\\sqrt{\\frac{k_BT_0}{m}}$ (constant)",
   "$u(t)\\to\\infty$ as $t\\to\\infty$",
   "$u(t)\\approx\\frac{7N_0}{6M}\\sqrt{\\frac{\\pi mk_BT_0}{2}}\\left[1-\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-6}\\right]$",
   "$u(t)\\approx\\frac{6N_0}{7M}\\sqrt{\\frac{\\pi mk_BT_0}{2}}\\left[1-\\left(1+\\frac{S}{6V}\\sqrt{\\frac{k_BT_0}{2\\pi m}}\\,t\\right)^{-7}\\right]$",
   "$u(t)\\approx\\frac{N_0m}{M}\\sqrt{\\frac{k_BT_0}{m}}\\left[1-e^{-St/V}\\right]$"
  ]
 },
 {
  "id": 93,
  "topic": "☠️ Diablo · CPhO 2018 P4",
  "group": "2018-P4",
  "part": 1,
  "q": "(1)(i) Fix the right end $P_2$ and connect the left end $P_1$ to a source giving $y(0,t)=A_0\\cos\\omega t$. The vibration amplitude decays along the propagation direction with decay constant $\\gamma>0$; on an infinite string the decaying wave is $y=Ae^{-\\gamma x}\\cos(\\omega t-\\omega x/u+\\varphi)$. The steady-state amplitude $A(x)$ on the finite string of length $L$ (right end fixed) is:",
  "image": "assets/cpho2018-p3-img2.png",
  "figureAlt": "Figure from CPhO 2018 Problem 4: taut string of length L from P1 to P2 along x",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$A(x)=A_0e^{-\\gamma x}\\left|\\cos\\left(\\frac{\\omega x}{u}\\right)\\right|$",
   "$A(x)=A_0e^{-\\gamma x}$",
   "$A(x)=A_0\\frac{e^{-\\gamma x}+e^{-\\gamma(2L-x)}}{2}$",
   "$A(x)=A_0\\frac{e^{-\\gamma x}-e^{-\\gamma(2L-x)}}{e^{-\\gamma L}}$",
   "$A(x)=2A_0e^{-\\gamma L}\\left|\\sin\\left(\\frac{\\omega x}{u}\\right)\\right|$",
   "$A(x)=A_0\\sqrt{1+e^{-4\\gamma L}-2e^{-2\\gamma L}\\cos(2\\omega L/u)}$ (independent of $x$)",
   "$A(x)=A_0\\frac{e^{-\\gamma x}+e^{-\\gamma(2L-x)}}{1-e^{-2\\gamma L}}$",
   "$A(x)=A_0\\frac{\\sqrt{e^{-2\\gamma x}+e^{-4\\gamma L+2\\gamma x}-2e^{-2\\gamma L}\\cos\\left(\\frac{2\\omega}{u}(x-L)\\right)}}{\\sqrt{1+e^{-4\\gamma L}-2e^{-2\\gamma L}\\cos\\left(\\frac{2\\omega L}{u}\\right)}}$",
   "$A(x)=A_0\\sqrt{e^{-2\\gamma x}+e^{-4\\gamma L+2\\gamma x}+2e^{-2\\gamma L}\\cos\\left(\\frac{2\\omega}{u}(x-L)\\right)}$",
   "$A(x)=A_0\\frac{\\sqrt{e^{-2\\gamma x}+e^{-4\\gamma L+2\\gamma x}-2e^{-2\\gamma L}\\cos\\left(\\frac{2\\omega L}{u}\\right)}}{\\sqrt{1+e^{-4\\gamma L}-2e^{-2\\gamma L}\\cos\\left(\\frac{2\\omega L}{u}\\right)}}$"
  ],
  "context": "As shown in the figure, a taut string of length $L$ is placed horizontally along the $x$ axis. The left end of the string is at the origin of coordinates. The string can be connected to a vibration source through its left or its right end, so that the string performs transverse forced vibrations along the $y$ direction; the propagation speed of the vibration is $u$.",
  "contextImages": [
   "assets/cpho2018-p3-img2.png"
  ]
 },
 {
  "id": 94,
  "topic": "☠️ Diablo · CPhO 2018 P4",
  "group": "2018-P4",
  "part": 2,
  "q": "(1)(ii) Neglecting decay, fix the right end $P_2$ and drive the left end $y(0,t)=A_0\\cos\\omega t$. The standing wave is $y=-\\frac{A_0}{\\sin(\\omega L/u)}\\sin(\\frac{\\omega x}{u}-\\frac{\\omega L}{u})\\cos\\omega t$. The $x$-coordinates of its nodes are:",
  "options": [
   "$x_n=L-(2n+1)\\frac{\\pi u}{2\\omega}$",
   "$x_n=\\frac{L}{2}$",
   "$x_n=L+n\\frac{\\pi u}{\\omega}$",
   "$x_n=L-n\\frac{\\pi u}{2\\omega}$",
   "$x_n=\\frac{\\pi u}{2\\omega}$ (one node only)",
   "$x_n=L-n\\frac{\\pi u}{\\omega}$, integer $n$ with $0\\le n<\\frac{L\\omega}{\\pi u}$",
   "$x_n=n\\frac{\\pi u}{\\omega}$, integer $n$ with $0\\le n\\le\\frac{L\\omega}{\\pi u}$",
   "$x_n=n\\frac{2\\pi u}{\\omega}$",
   "no nodes inside the string",
   "$x_n=L-n\\frac{2\\pi u}{\\omega}$"
  ]
 },
 {
  "id": 95,
  "topic": "☠️ Diablo · CPhO 2018 P4",
  "group": "2018-P4",
  "part": 3,
  "q": "(2) Both ends driven: $y(0,t)=A_0\\cos\\omega t$ and $y(L,t)=A_0\\cos(\\omega t+\\varphi_0)$, decay neglected. For $\\varphi_0=0$, the steady vibration and resonance condition are:",
  "options": [
   "$y=\\frac{A_0}{\\sin(\\omega L/u)}\\sin(\\frac{\\omega x}{u})\\cos\\omega t$; no resonance",
   "$y=\\frac{A_0}{\\sin(\\omega L/2u)}\\sin(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{2n\\pi u}{L}$",
   "$y=A_0\\cos(\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{n\\pi u}{L}$",
   "$y=\\frac{A_0}{\\cos(\\omega L/2u)}\\cos(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{2n_1\\pi u}{L}$",
   "$y=\\frac{A_0}{\\cos(\\omega L/2u)}\\sin(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{(2n+1)\\pi u}{2L}$",
   "$y=\\frac{A_0}{\\cos(\\omega L/u)}\\cos(\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{(2n+1)\\pi u}{2L}$",
   "$y=0$ for all $\\omega$",
   "$y=\\frac{A_0}{\\sin(\\omega L/u)}\\left[\\sin(\\frac{\\omega L}{u}-\\frac{\\omega x}{u})\\cos\\omega t+\\sin(\\frac{\\omega x}{u})\\cos(\\omega t+\\varphi_0)\\right]$; resonance $\\omega=\\frac{2n_2\\pi u}{L}$",
   "$y=\\frac{A_0}{\\cos(\\omega L/2u)}\\cos(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{(2n_1+1)\\pi u}{L}$",
   "$y=2A_0\\cos\\omega t$ (rigid translation)"
  ]
 },
 {
  "id": 96,
  "topic": "☠️ Diablo · CPhO 2018 P4",
  "group": "2018-P4",
  "part": 4,
  "q": "(2) Same two-end driving, now with $\\varphi_0=\\pi$ (i.e. $y(L,t)=-A_0\\cos\\omega t$), decay neglected. The steady vibration and resonance condition are:",
  "options": [
   "$y=A_0\\cos(\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{2n\\pi u}{L}$",
   "$y=\\frac{A_0}{\\sin(\\omega L/u)}\\left[\\sin(\\frac{\\omega L}{u}-\\frac{\\omega x}{u})-\\sin(\\frac{\\omega x}{u})\\right]\\cos\\omega t$; resonance $\\omega=\\frac{(2n+1)\\pi u}{L}$",
   "$y=\\frac{A_0}{\\cos(\\omega L/2u)}\\cos(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{(2n+1)\\pi u}{L}$",
   "$y=\\frac{A_0}{\\sin(\\omega L/u)}\\sin(\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{n\\pi u}{L}$",
   "$y=\\frac{A_0}{\\sin(\\omega L/2u)}\\cos(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{(2n+1)\\pi u}{2L}$",
   "$y=\\frac{A_0}{\\sin(\\omega L/u)}\\left[\\sin(\\frac{\\omega L}{u}-\\frac{\\omega x}{u})+\\sin(\\frac{\\omega x}{u})\\right]\\cos\\omega t$; resonance $\\omega=\\frac{2n\\pi u}{L}$",
   "$y=\\frac{A_0}{\\sin(\\omega L/2u)}\\sin(\\frac{\\omega L}{2u}-\\frac{\\omega x}{u})\\cos\\omega t$; resonance $\\omega=\\frac{2n\\pi u}{L}$, $n=1,2,\\dots$",
   "$y=2A_0\\sin(\\frac{\\omega x}{u})\\cos\\omega t$; no resonance",
   "$y=0$ for all $\\omega$",
   "$y=\\frac{A_0}{\\sin(\\omega L/2u)}\\sin(\\frac{\\omega x}{2u})\\cos\\omega t$; resonance $\\omega=\\frac{n\\pi u}{L}$"
  ]
 },
 {
  "id": 97,
  "topic": "☠️ Diablo · CPhO 2018 P1",
  "group": "2018-P1",
  "part": 2,
  "q": "(2) For the rolling ball on the hemisphere of part (1) (friction coefficient $\\mu$, max static = sliding): when it reaches angular position $\\theta_2$ it begins to slip. The equation determining $\\theta_2$ is:",
  "options": [
   "$\\frac27g\\sin\\theta_2-\\mu g\\cos\\theta_2+a_M\\left(\\frac27\\cos\\theta_2+\\mu\\sin\\theta_2\\right)+(M+m)V_M^2/[(R+r)m]=0$",
   "$\\frac27g\\sin\\theta_2=\\mu g\\cos\\theta_2$",
   "$\\tan\\theta_2=\\frac{2}{7\\mu}$",
   "$a_M(\\theta_2)=g\\tan\\theta_2$",
   "$\\sin\\theta_2=\\mu\\cos\\theta_2$",
   "$f=\\mu N$ with $f=\\frac{2}{7}ma_M$, $N=mg\\cos\\theta_2$",
   "$\\frac27g\\sin\\theta_2+\\mu g\\cos\\theta_2+a_M(\\theta_2)\\left(\\frac27\\cos\\theta_2-\\mu\\sin\\theta_2\\right)=0$",
   "$\\frac27g\\sin\\theta_2-\\mu g\\cos\\theta_2+a_M(\\theta_2)\\left(\\frac27\\cos\\theta_2+\\mu\\sin\\theta_2\\right)+\\frac{\\mu(M+m)^2V_M^2(\\theta_2)}{(R+r)m^2\\cos^2\\theta_2}=0$",
   "$\\mu mg\\cos\\theta_2=\\frac27mg\\sin\\theta_2+a_M(\\theta_2)\\cos\\theta_2$",
   "$\\frac{5}{7}mg\\sin\\theta_2=\\mu\\left(mg\\cos\\theta_2-m\\frac{v_C^2}{R+r}\\right)$"
  ]
 },
 {
  "id": 98,
  "topic": "☠️ Diablo · CPhO 2018 P1",
  "group": "2018-P1",
  "part": 3,
  "q": "(3) At the instant the ball just leaves the hemisphere (angle $\\theta_3$, normal force $N=0$), the hemisphere's acceleration is zero. The speed $v'_C$ of the ball's centre relative to the hemisphere is:",
  "options": [
   "$v'_C=\\sqrt{(R+r)g\\cos\\theta_3}$",
   "$v'_C=\\sqrt{(R+r)g/\\cos\\theta_3}$",
   "$v'_C=\\sqrt{(R+r)g\\sin\\theta_3}$",
   "$v'_C=0$",
   "$v'_C=(R+r)g\\cos\\theta_3$",
   "$v'_C=\\sqrt{(R+r)g\\cos\\theta_3/2}$",
   "$v'_C=\\sqrt{2(R+r)g\\cos\\theta_3}$",
   "$v'_C=\\sqrt{Rg\\cos\\theta_3}$",
   "$v'_C=\\sqrt{(R+r)g\\cos\\theta_3}/2$",
   "$v'_C=\\sqrt{7(R+r)g\\cos\\theta_3/5}$"
  ]
 },
 {
  "id": 99,
  "topic": "☠️ Diablo · CPhO 2018 P2",
  "group": "2018-P2",
  "part": 1,
  "q": "(1) For the oscillating plate 3 (mass $m$, area $S$, pulsing between capacitor plates area $S$, gap $d$, source $U$): to lift plate 3 from plate 2 initially, the electromotive force $U$ must be at least:",
  "options": [
   "$U_{\\min}=0$",
   "$U_{\\min}=\\sqrt{\\frac{md^2g}{2\\varepsilon_0S}}$",
   "$U_{\\min}=\\sqrt{\\frac{4md^2g}{\\varepsilon_0S}}$",
   "$U_{\\min}=\\frac{md^2g}{2\\varepsilon_0S}$",
   "$U_{\\min}=\\sqrt{\\frac{\\varepsilon_0S}{2md^2g}}$",
   "$U_{\\min}=\\sqrt{\\frac{md^3g}{2\\varepsilon_0S}}$",
   "$U_{\\min}=\\sqrt{\\frac{2mdg}{\\varepsilon_0S}}$",
   "$U_{\\min}=\\sqrt{\\frac{2md^2g}{\\varepsilon_0S}}$",
   "$U_{\\min}=\\sqrt{\\frac{md^2g}{\\varepsilon_0S}}$",
   "$U_{\\min}=\\sqrt{\\frac{2md^2g}{3\\varepsilon_0S}}$"
  ],
  "partLabel": "(1)(ii)"
 },
 {
  "id": 100,
  "topic": "☠️ Diablo · CPhO 2018 P2",
  "group": "2018-P2",
  "part": 2,
  "q": "(2) The period $T=t_1+t_2$ of plate 3's up-and-down motion ($B=\\varepsilon_0SU^2/(md^3)$) is:",
  "options": [
   "$T=\\sqrt{\\frac{md}{\\varepsilon_0S}}\\frac{d}{U}\\left[\\ln\\frac{(3Bd+2g)+\\sqrt{8Bd(Bd+g)}}{Bd+2g}-\\ln\\frac{(3Bd-2g)+\\sqrt{8Bd(Bd-g)}}{Bd-2g}\\right]$",
   "$T=2\\pi\\sqrt{\\frac{m}{B}}$",
   "$T=\\sqrt{\\frac{md}{\\varepsilon_0S}}\\frac{d}{U}\\left[\\ln\\frac{(3Bd-2g)+\\sqrt{8Bd(Bd-g)}}{Bd-2g}+\\ln\\frac{(3Bd+2g)+\\sqrt{8Bd(Bd+g)}}{Bd+2g}\\right]$",
   "$T=0$ (plate stays at rest)",
   "$T=\\sqrt{\\frac{2md^2}{\\varepsilon_0SU^2-gmd}}$",
   "$T=\\sqrt{\\frac{md}{\\varepsilon_0S}}\\frac{d}{U}\\ln\\frac{(3Bd)^2}{B^2d^2-4g^2}$",
   "$T=\\sqrt{\\frac{md^3}{\\varepsilon_0SU^2}}\\cdot 2$",
   "$T=2\\sqrt{\\frac{2m}{B}}$",
   "$T=\\frac{d}{U}\\sqrt{\\frac{m}{\\varepsilon_0S}}\\ln\\frac{3Bd}{Bd-2g}$",
   "$T=\\frac{2d}{U}\\sqrt{\\frac{md}{\\varepsilon_0S}}$"
  ]
 },
 {
  "id": 101,
  "topic": "☠️ Diablo · CPhO 2018 P3",
  "group": "2018-P3",
  "part": 2,
  "q": "(2) For the soft rope driven by the pulley (axle height $L$, radius $R$, friction $\\mu$, speed $v$), if it is still slipping when it reaches maximum speed, $v_{\\max}$ is:",
  "image": "assets/cpho2018-p3-img1.png",
  "figureAlt": "Figure from CPhO 2018 Problem 3: rope over driven pulley",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$v_{\\max}=\\mu R\\omega$",
   "$v_{\\max}=\\sqrt{Lg(1-e^{-\\mu\\pi})+Rg\\frac{2\\mu}{1+\\mu^2}(1+e^{-\\mu\\pi})}$",
   "$v_{\\max}=\\sqrt{Lg(1+e^{-\\mu\\pi})+Rg\\frac{2\\mu}{1+\\mu^2}(1-e^{-\\mu\\pi})}$",
   "$v_{\\max}=\\sqrt{Lg(1-e^{-2\\mu\\pi})}$",
   "$v_{\\max}=\\sqrt{Lg+Rg\\frac{\\mu}{1+\\mu^2}}$",
   "$v_{\\max}=\\sqrt{2Lg(1-e^{-\\mu\\pi})}$",
   "$v_{\\max}=\\sqrt{2Rg\\frac{2\\mu}{1+\\mu^2}(1+e^{-\\mu\\pi})}$",
   "$v_{\\max}=\\sqrt{Lg(1-e^{-\\mu\\pi})-Rg\\frac{2\\mu}{1+\\mu^2}(1+e^{-\\mu\\pi})}$",
   "$v_{\\max}=R\\omega$ always",
   "$v_{\\max}=\\sqrt{Lg+Rg\\frac{2\\mu}{1+\\mu^2}}$"
  ]
 },
 {
  "id": 102,
  "topic": "☠️ Diablo · CPhO 2018 P6",
  "group": "2018-P6",
  "part": 2,
  "q": "(2) At a spherical interface between $n_1>0$ and $n_2<0$ (convention: object distance $s_1$ and image distance $s_2$ positive on their own sides, negative on the opposite side), the paraxial imaging formula is:",
  "image": "assets/cpho2018-p5-img1.png",
  "figureAlt": "Figures a/b from CPhO 2018 Problem 6: positive and negative refraction",
  "figureCaption": "Figures (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=\\frac{n_1-n_2}{R}$",
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=\\frac{n_2}{R}$",
   "$\\frac{1}{s_1}+\\frac{1}{s_2}=\\frac{n_2-n_1}{R}$",
   "$\\frac{n_1}{s_1}-\\frac{n_2}{s_2}=\\frac{n_1+n_2}{R}$",
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=2\\frac{n_2-n_1}{R}$",
   "$\\frac{n_2}{s_1}+\\frac{n_1}{s_2}=\\frac{n_2-n_1}{R}$",
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=\\frac{n_2-n_1}{R}$",
   "$\\frac{n_1}{s_1}-\\frac{n_2}{s_2}=\\frac{n_2-n_1}{R}$",
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=0$",
   "$\\frac{n_1}{s_1}+\\frac{n_2}{s_2}=\\frac{n_1+n_2}{R}$"
  ]
 },
 {
  "id": 103,
  "topic": "☠️ Diablo · CPhO 2018 P6",
  "group": "2018-P6",
  "part": 3,
  "q": "(3) Parallel light enters a thin convex lens (focal length $f$), and a spherical interface to medium $n_2$ is placed at distance $d$ before the would-be focus, so the virtual object distance for the interface is $s_1=-(f-d)$. With $n_1>0$ (air), the image distance $s_2$ from the interface is:",
  "image": "assets/cpho2018-p5-img2.png",
  "figureAlt": "Figure 3 from CPhO 2018 Problem 6: ray diagram with spherical interface",
  "figureCaption": "Figure (extracted from the official CPhO 2018 PDF)",
  "options": [
   "$s_2=\\frac{n_2R(f-d)}{(n_2-n_1)(f-d)-n_1R}$",
   "$s_2=\\frac{R(f-d)}{n_2(f-d)+n_1R}$",
   "$s_2=\\frac{n_2R(f-d)}{(n_2+n_1)(f-d)+n_1R}$",
   "$s_2=f-d$",
   "$s_2=\\frac{2n_2R(f-d)}{(n_2-n_1)(f-d)+n_1R}$",
   "$s_2=\\frac{n_1R(f-d)}{(n_2-n_1)(f-d)+n_2R}$",
   "$s_2=\\frac{n_2(f-d)R}{n_1(f-d)+n_2R}$",
   "$s_2=-f+d$",
   "$s_2=\\frac{n_2R(f-d)}{(n_2-n_1)(f-d)+n_1R}$",
   "$s_2=\\frac{n_2R(f-d)}{(n_1-n_2)(f-d)+n_1R}$"
  ]
 },
 {
  "id": 104,
  "topic": "☠️ Diablo · CPhO 2018 P7",
  "group": "2018-P7",
  "part": 1,
  "q": "(1) For a real free particle of mass $m$ with kinetic energy $K=p^2/(2m)$, using $dK=\\mathbf v\\cdot d\\mathbf p$, the velocity is:",
  "options": [
   "$\\mathbf v=\\frac{d\\mathbf p}{dt}$",
   "$\\mathbf v=m\\mathbf p$",
   "$\\mathbf v=\\frac{\\mathbf p}{2m}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}$",
   "$\\mathbf v=0$",
   "$\\mathbf v=2\\frac{\\mathbf p}{m}$",
   "$\\mathbf v=\\frac{p}{m}\\hat{\\mathbf p}+\\alpha\\hat{\\mathbf p}$",
   "$\\mathbf v=\\sqrt{2K/m}$ (magnitude only)",
   "$\\mathbf v=\\mathbf p/m$ only for $p\\to0$",
   "$\\mathbf v=\\frac{\\mathbf p}{m^2}$"
  ],
  "context": "In solid materials the physical properties can be studied, once the interactions are taken into account, with the concept of a “quasi-particle”. The relation between the kinetic energy and the momentum of a quasi-particle may differ from that of a real particle. When an external electric or magnetic field is applied, the motion of a quasi-particle can often be treated by the methods of classical mechanics. In a certain two-dimensional interface structure there are quasi-particles of charge $q$ and effective mass $m$, which can move only in the $x$–$y$ plane; the relation between their kinetic energy $K$ and the magnitude $p$ of their momentum is $K=\\frac{p^2}{2m}+\\alpha p$, where $\\alpha$ is a positive constant."
 },
 {
  "id": 105,
  "topic": "☠️ Diablo · CPhO 2018 P7",
  "group": "2018-P7",
  "part": 2,
  "q": "(2) For the quasi-particle with $K=p^2/(2m)+\\alpha p$ ($\\alpha>0$), the relation between $\\mathbf v$ and $\\mathbf p$ is:",
  "options": [
   "$\\mathbf v=\\sqrt{\\alpha^2+2K/m}\\,\\hat{\\mathbf p}$ (speed only)",
   "$\\mathbf v=\\frac{\\mathbf p}{m}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}+\\alpha\\frac{\\mathbf p}{p}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}+\\alpha\\frac{p}{\\mathbf p}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}\\cdot\\alpha$",
   "$\\mathbf v=\\alpha\\frac{\\mathbf p}{p}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}+\\alpha\\mathbf p$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}+\\frac{\\alpha}{p}\\hat{\\mathbf p}$",
   "$\\mathbf v=\\frac{2\\mathbf p}{m}+\\alpha\\frac{\\mathbf p}{p}$",
   "$\\mathbf v=\\frac{\\mathbf p}{m}-\\alpha\\frac{\\mathbf p}{p}$"
  ]
 },
 {
  "id": 106,
  "topic": "☠️ Diablo · CPhO 2018 P7",
  "group": "2018-P7",
  "part": 4,
  "q": "(4) In uniform $B$ along $+z$, a quasi-particle with kinetic energy $K$ moves in a circle. Its orbital radius is:",
  "options": [
   "$R=\\frac{2\\sqrt{m^2\\alpha^2+2mK}}{qB}$",
   "$R=\\frac{-m\\alpha+\\sqrt{m^2\\alpha^2+mK}}{qB}$",
   "$R=\\frac{qB}{-m\\alpha+\\sqrt{m^2\\alpha^2+2mK}}$",
   "$R=\\frac{mK}{qB\\alpha}$",
   "$R=\\frac{m\\alpha+\\sqrt{m^2\\alpha^2+2mK}}{qB}$",
   "$R=\\frac{-m\\alpha+\\sqrt{m^2\\alpha^2+2mK}}{qB}$",
   "$R=\\frac{-m\\alpha+\\sqrt{m^2\\alpha^2+2mK}}{2qB}$",
   "$R=\\frac{\\sqrt{m^2\\alpha^2+2mK}-m\\alpha}{qB^2}$",
   "$R=\\frac{\\sqrt{2mK}}{qB}$",
   "$R=\\frac{m\\alpha}{qB}$"
  ]
 },
 {
  "id": 107,
  "topic": "☠️ Diablo · CPhO 2018 P7",
  "group": "2018-P7",
  "part": 5,
  "q": "(5) In uniform electric field $E$ along $+x$, for the quasi-particle (part (2)'s velocity law) moving at speed $v\\ne\\alpha$ at angle $\\theta$ to $+x$, the transverse acceleration $a_y$ is:",
  "options": [
   "$a_y=\\frac{qE}{m}\\frac{\\alpha\\cos\\theta\\sin\\theta}{v-\\alpha}$",
   "$a_y=-\\frac{qE}{m}\\cos\\theta\\sin\\theta$",
   "$a_y=0$",
   "$a_y=-\\frac{qE}{m}\\frac{\\alpha\\sin\\theta}{v}$",
   "$a_y=-\\frac{qE}{m}\\frac{2\\alpha\\cos\\theta\\sin\\theta}{v-\\alpha}$",
   "$a_y=-\\frac{qE}{m}\\frac{\\alpha\\cos\\theta\\sin\\theta}{v+\\alpha}$",
   "$a_y=-\\frac{qE}{m}\\frac{\\alpha\\cos^2\\theta}{v-\\alpha}$",
   "$a_y=-\\frac{qE}{m}\\frac{\\alpha\\cos\\theta\\sin\\theta}{v-\\alpha}$",
   "$a_y=\\frac{qE}{m}$",
   "$a_y=-\\frac{qE}{m}\\frac{\\alpha\\sin^2\\theta}{v-\\alpha}$"
  ]
 },
 {
  "id": 108,
  "topic": "☠️ Diablo · CPhO 2018 P8",
  "group": "2018-P8",
  "part": 2,
  "q": "(2) In the mirror frame $S'$, both incident and reflected radiation are 1-D blackbody spectra with temperatures $T'_1,T'_2$. Using the relativistic Doppler factor $\\nu'_1/\\nu_1=\\sqrt{(c-v)/(c+v)}$, the Carnot efficiency of this heat engine is:",
  "options": [
   "$\\eta'=1-\\frac{c-v}{c+v}$",
   "$\\eta'=\\frac{2v}{c-v}$",
   "$\\eta'=0$ (since $T'_2=T'_1$)",
   "$\\eta'=1-\\frac{T'_2}{T'_1}=\\frac{2v}{c+v}$",
   "$\\eta'=\\left(\\frac{c-v}{c+v}\\right)^2$",
   "$\\eta'=1-\\sqrt{\\frac{c-v}{c+v}}$",
   "$\\eta'=\\frac{v}{c}$",
   "$\\eta'=1$",
   "$\\eta'=\\frac{v}{2c}$",
   "$\\eta'=-1$ (heat flows cold to hot)"
  ]
 },
 {
  "id": 109,
  "topic": "☠️ Diablo · CPhO 2018 P8",
  "group": "2018-P8",
  "part": 1,
  "q": "(1) One-dimensional blackbody radiation falls normally on a perfectly reflecting mirror moving uniformly away from the radiation at speed $v$, balanced by resistance $F$. From photon momentum and energy conservation (photon $E/p=c$), the efficiency $\\eta=Fv/\\varepsilon_1$ with which incident photon energy is converted to work is:",
  "options": [
   "$\\eta=\\frac{v}{c}$",
   "$\\eta=\\frac{2v}{c+v}$",
   "$\\eta=1-\\frac{v}{c}$",
   "$\\eta=0$",
   "$\\eta=\\frac{c+v}{2v}$",
   "$\\eta=\\left(\\frac{c-v}{c+v}\\right)^2$",
   "$\\eta=\\frac{v}{c+v}$",
   "$\\eta=\\frac{v^2}{c^2}$",
   "$\\eta=\\frac{2v}{c-v}$",
   "$\\eta=\\frac{c-v}{c+v}$"
  ],
  "context": "Thermal radiation falls on a mirror; the mirror can use the radiation pressure of the thermal radiation to do work on the surroundings. This process can be studied by dynamics or by thermodynamics. For simplicity, treat the thermal radiation as one-dimensional blackbody radiation falling normally on a plane ideal (totally) reflecting mirror. The radiation pressure on the mirror is balanced by an external resistance force, so that the mirror moves uniformly with velocity $v$ in the same direction as the incident radiation. In the laboratory frame the one-dimensional blackbody radiation spectrum at temperature $T$ (the radiation energy emitted per unit time per unit frequency interval near the frequency $\\nu$) is $\\varphi(\\nu,T)=\\frac{2h\\nu}{e^{h\\nu/kT}-1}$, where $h$ is the Planck constant and $k$ is the Boltzmann constant. The speed of light in vacuum is $c$."
 },
 {
  "id": 110,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 6,
  "q": "(6) Using the Sun's core mass $M_{S,\\mathrm{core}}<M_S$ inside radius $R/4$ and the measured proton–proton reaction-rate curve, the core temperature $T$ inferred from the overall solar fusion rate is approximately:",
  "options": [
   "$2.0\\times10^{7}\\ \\mathrm{K}$",
   "$1.0\\times10^{8}\\ \\mathrm{K}$",
   "$5.8\\times10^{3}\\ \\mathrm{K}$",
   "$1.0\\times10^{10}\\ \\mathrm{K}$",
   "$1.0\\times10^{7}\\ \\mathrm{K}$",
   "$1.5\\times10^{7}\\ \\mathrm{K}$",
   "$3.0\\times10^{8}\\ \\mathrm{K}$",
   "$5.0\\times10^{5}\\ \\mathrm{K}$",
   "$1.0\\times10^{6}\\ \\mathrm{K}$",
   "$10^{4}\\ \\mathrm{K}$"
  ]
 },
 {
  "id": 111,
  "topic": "☠️ Diablo · CPhO 2019 P6",
  "group": "2019-P6",
  "part": 7,
  "q": "(7) In the $pp$ fusion chain, $p+p\\to d+e^++\\nu_e$ releases $0.49\\ \\mathrm{MeV}$, shared among deuteron, positron and neutrino (initial protons essentially at rest). The maximum possible neutrino energy is:",
  "options": [
   "$0.49\\times(m_e/m_D)\\ \\mathrm{MeV}$",
   "$1.02\\ \\mathrm{MeV}$",
   "$0.049\\ \\mathrm{MeV}$",
   "$0.49\\times2\\ \\mathrm{MeV}$",
   "$0.49/3\\ \\mathrm{MeV}$",
   "$0.49/2\\ \\mathrm{MeV}$",
   "$0\\ \\mathrm{MeV}$",
   "$0.26\\ \\mathrm{MeV}$",
   "$0.49\\ \\mathrm{MeV}$",
   "$0.511\\ \\mathrm{MeV}$"
  ]
 },
 {
  "id": 112,
  "topic": "☠️ Diablo · CPhO 2020 P2",
  "group": "2020-P2",
  "part": 4,
  "q": "(4) A dipole $p_1=q\\,\\Delta l$ at distance $r\\gg\\Delta l$ from the centre of an isolated conducting sphere radius $R_0$: the magnitude of the total image dipole moment inside the sphere is:",
  "options": [
   "$\\left(\\frac{R_0}{r}\\right)^3p_1/2$",
   "$4\\left(\\frac{R_0}{r}\\right)^3p_1$",
   "$\\frac{R_0}{r}p_1$",
   "$3\\left(\\frac{R_0}{r}\\right)^3p_1$",
   "$\\left(\\frac{R_0}{r}\\right)^3p_1$",
   "$\\left(\\frac{R_0}{r}\\right)^2p_1$",
   "$\\left(\\frac{R_0}{r}\\right)^5p_1$",
   "$\\left(\\frac{r}{R_0}\\right)^3p_1$",
   "$p_1$",
   "$2\\left(\\frac{R_0}{r}\\right)^3p_1$"
  ]
 },
 {
  "id": 113,
  "topic": "☠️ Diablo · CPhO 2020 P2",
  "group": "2020-P2",
  "part": 5,
  "q": "(5) For two identical conducting spheres radius $R_0$ in a uniform field $E_0$, centres separated by $r>2R_0$ along the field, slowly brought infinitely close together (spark discharge ignored): the field at the midpoint of their line of centres:",
  "options": [
   "equals $2E_0$",
   "equals $E_0/2$",
   "tends to $0$ (screens completely)",
   "is zero only if the spheres are grounded",
   "depends only on $R_0$, not on the gap",
   "oscillates without bound",
   "tends to $E_0$",
   "tends to infinity as $r\\to2R_0$ due to electrostatic induction (image-charge series)",
   "tends to a finite maximum $\\approx8E_0$",
   "remains $\\le E_0$ for every gap"
  ]
 },
 {
  "id": 114,
  "topic": "☠️ Diablo · CPhO 2020 P5",
  "group": "2020-P5",
  "part": 5,
  "q": "(5) If the electron density fluctuates by $\\Delta n_e/n_e$, the differential phase shift between the two circular polarizations ($f_p,f_B\\ll f$, plasma path $d$, refractive index $n_\\mp$) is:",
  "options": [
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f}{n c}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f_p^2}{n c(f\\pm f_B)}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{2\\pi f_p^2}{n c(f\\mp f_B)}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f_p^2}{n c f_B}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f_p^2}{n c(f\\mp f_B)}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f_p^2}{n c n_e}\\Delta n_e^2$",
   "$\\Delta\\varphi_\\mp=-\\frac{\\pi f_p^2}{n c(f\\mp f_B)}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{3e^3n_edB}{4\\pi^2\\varepsilon_0m_e^2cf^2}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=\\frac{\\pi f^2}{n c f_p^2}\\frac{\\Delta n_e}{n_e}$",
   "$\\Delta\\varphi_\\mp=0$"
  ]
 },
 {
  "id": 115,
  "topic": "☠️ Diablo · CPhO 2020 P6",
  "group": "2020-P6",
  "part": 4,
  "q": "(4) Three $\\pi^-$ mesons share available energy $Q=m_\\pi c^2\\sum_i(\\gamma_i-1)$ ($K=m_\\pi c^2/Q$, dimensionless $d_i=K(\\gamma_i-1)$). Momentum conservation requires $p_i+p_j>p_k$, equivalently $\\sqrt{d_1^2+2d_1K}\\le\\sqrt{d_2^2+2d_2K}+\\sqrt{d_3^2+2d_3K}$ etc. In the massless limit ($K\\to0$, $d_i$ plotted in the problem's $X,Y$ coordinates), the allowed Dalitz region is bounded by:",
  "image": "assets/cpho2020-p7-img2.png",
  "figureAlt": "Figure 6c from CPhO 2020: Dalitz plot triangle in d1,d2,d3 coordinates",
  "figureCaption": "Figure 6c (extracted from the official CPhO 2020 PDF)",
  "options": [
   "$(y-\\frac12)(y-\\sqrt3x)(y+\\sqrt3x)\\le0$ (a triangle)",
   "$y^2-3x^2=0$ (two lines only)",
   "$y\\ge\\sqrt3|x|$ (a wedge)",
   "$d_1+d_2+d_3=1$ with $d_i\\ge0$ only",
   "$(y-1)(y-\\sqrt3x)(y+\\sqrt3x)\\ge0$",
   "$x^2+y^2\\le1$ (a disc)",
   "$(y-\\frac12)^2+3x^2\\le1$ (an ellipse)",
   "empty (no allowed region)",
   "$x+y\\le1$ (a half-plane)",
   "$(y-\\frac12)(y-\\sqrt3x)(y+\\sqrt3x)\\ge0$"
  ]
 }
];
