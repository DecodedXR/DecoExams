/* MA 261 step-by-step lessons, shared by the Exam 1, Exam 2 and Final labs (rendered by ../teach.js).
   Keys match ma261/final (Exam 1's "vf" = vector functions is mapped to "vfn" by its page).
   Worked examples are written for this lab; every answer was checked with sympy. */
window.TEACH = (() => { const R = String.raw; return {

vec: {
  words: [
    [R`Vector \(\langle a,b,c\rangle\)`, R`An arrow: \(a\) steps in x, \(b\) in y, \(c\) in z. Where it starts doesn't matter, only its length and direction.`],
    [R`Magnitude \(|\vec v|\)`, R`The arrow's length: \(\sqrt{a^2+b^2+c^2}\).`],
    [R`Unit vector`, R`An arrow of length 1. Divide any vector by its length to get one: \(\vec v/|\vec v|\).`],
    [R`Dot product \(\vec a\cdot\vec b\)`, R`Multiply matching parts and add. The result is a <b>number</b>. Zero means perpendicular (orthogonal).`],
    [R`Cross product \(\vec a\times\vec b\)`, R`A <b>vector</b> perpendicular to both. Its length is the area of the parallelogram they span.`],
    [R`Projection`, R`The "shadow" of one vector along another.`]
  ],
  method: [
    R`<b>Angle between two vectors:</b> dot product, divide by both lengths, take \(\cos^{-1}\): \(\theta=\cos^{-1}\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}\).`,
    R`<b>Cross product:</b> \(\langle a_2b_3-a_3b_2,\ a_3b_1-a_1b_3,\ a_1b_2-a_2b_1\rangle\). Check it: it must dot to 0 with both inputs.`,
    R`<b>Triangle from three points P, Q, R:</b> make two edge vectors \(\vec{PQ}=Q-P\) and \(\vec{PR}=R-P\).`,
    R`Area of the triangle \(=\tfrac12|\vec{PQ}\times\vec{PR}|\). (Parallelogram: no \(\tfrac12\).)`
  ],
  ex: [
    { t: "The angle between two vectors",
      q: R`Find the angle between \(\vec a=\langle1,1,0\rangle\) and \(\vec b=\langle1,0,1\rangle\).`,
      steps: [
        ["Dot product.", R`\(1\cdot1+1\cdot0+0\cdot1=1\).`],
        ["Lengths.", R`\(|\vec a|=\sqrt{1+1+0}=\sqrt2\), and \(|\vec b|=\sqrt2\) too.`],
        ["Cosine of the angle.", R`\(\cos\theta=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12\).`],
        ["Undo the cosine.", R`\(\theta=\cos^{-1}\tfrac12=\frac\pi3\) (60°).`]
      ], a: R`\(\theta=\pi/3\).` },
    { t: "Exam shape: area of a triangle",
      q: R`Find the area of the triangle with corners \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\).`,
      steps: [
        ["Edge vectors from P.", R`\(\vec{PQ}=Q-P=\langle-1,2,0\rangle\), \(\vec{PR}=R-P=\langle-1,0,3\rangle\).`],
        ["First component: cover the first column.", R`\(2\cdot3-0\cdot0=6\).`],
        ["Second component (watch the order).", R`\(a_3b_1-a_1b_3=0\cdot(-1)-(-1)\cdot3=3\).`],
        ["Third component.", R`\(a_1b_2-a_2b_1=(-1)\cdot0-2\cdot(-1)=2\). So \(\vec{PQ}\times\vec{PR}=\langle6,3,2\rangle\).`],
        ["Check perpendicular.", R`\(\langle6,3,2\rangle\cdot\langle-1,2,0\rangle=-6+6=0\) ✓ and \(\cdot\langle-1,0,3\rangle=-6+6=0\) ✓.`],
        ["Length, then half.", R`\(\sqrt{36+9+4}=7\). Area \(=\tfrac72\).`]
      ], a: R`\(\tfrac72\).` }
  ],
  traps: [
    R`The middle component of a cross product is the one people get backwards. Use \(a_3b_1-a_1b_3\), or check your answer by dotting.`,
    R`A triangle is half the parallelogram. Forgetting the \(\tfrac12\) is the most common lost point.`,
    R`Dot product → number. Cross product → vector. An answer of the wrong kind is wrong no matter the numbers.`
  ]
},

lp: {
  words: [
    [R`Direction vector \(\vec d\)`, R`The way a line points. Any two points on the line give one: \(Q-P\).`],
    [R`Parametric line`, R`\(\vec r(t)=P+t\vec d\): start at P, take \(t\) steps along \(\vec d\).`],
    [R`Normal vector \(\vec n\)`, R`An arrow sticking straight out of a plane (perpendicular to every direction in it).`],
    [R`Plane equation`, R`\(a(x-x_0)+b(y-y_0)+c(z-z_0)=0\) with \(\vec n=\langle a,b,c\rangle\) and a point \((x_0,y_0,z_0)\).`]
  ],
  method: [
    R`<b>Line:</b> get a point and a direction. Write \(\langle x_0+at,\ y_0+bt,\ z_0+ct\rangle\).`,
    R`<b>Plane:</b> get a point and a normal. Two directions in the plane? Their cross product is the normal.`,
    R`<b>Where a line hits a plane:</b> substitute the line's \(x,y,z\) into the plane's equation, solve for \(t\), plug \(t\) back in.`,
    R`Check every answer by plugging the given points back in.`
  ],
  ex: [
    { t: "A line through two points",
      q: R`Write the line through \(P(1,2,3)\) and \(Q(3,1,5)\).`,
      steps: [
        ["Direction.", R`\(\vec d=Q-P=\langle2,-1,2\rangle\).`],
        ["Start at P.", R`\(\vec r(t)=\langle1+2t,\ 2-t,\ 3+2t\rangle\).`],
        ["Check.", R`\(t=0\) gives P; \(t=1\) gives \((3,1,5)=Q\). ✓`]
      ], a: R`\(\langle1+2t,\ 2-t,\ 3+2t\rangle\).` },
    { t: "Exam shape: plane through three points, then a line meets it",
      q: R`Find the plane through \(P(1,0,0)\), \(Q(0,2,0)\), \(R(0,0,3)\). Where does the line \(\langle t,t,t\rangle\) cross it?`,
      steps: [
        ["Two directions in the plane.", R`\(\vec{PQ}=\langle-1,2,0\rangle\), \(\vec{PR}=\langle-1,0,3\rangle\).`],
        ["Normal = their cross product.", R`\(\vec n=\langle6,3,2\rangle\) (worked out in the vectors lesson).`],
        ["Plane through P.", R`\(6(x-1)+3(y-0)+2(z-0)=0\Rightarrow6x+3y+2z=6\).`],
        ["Check Q and R.", R`\(Q\): \(0+6+0=6\) ✓. \(R\): \(0+0+6=6\) ✓.`],
        ["Substitute the line.", R`\(6t+3t+2t=6\Rightarrow11t=6\Rightarrow t=\tfrac6{11}\).`],
        ["The point.", R`\(\left(\tfrac6{11},\tfrac6{11},\tfrac6{11}\right)\).`]
      ], a: R`\(6x+3y+2z=6\); they meet at \(\left(\tfrac6{11},\tfrac6{11},\tfrac6{11}\right)\).` }
  ],
  traps: [
    R`A line needs a <b>direction</b>; a plane needs a <b>normal</b>. Using a plane's normal as a line's direction makes the line perpendicular to the plane, which is only right when the question asks for that.`,
    R`Parallel planes have parallel normals. A line is parallel to a plane when its direction is perpendicular to the normal (dot product 0).`,
    R`After finding \(t\), plug it back in. The question wants a point, not \(t\).`
  ]
},

quad: {
  words: [
    [R`Quadric surface`, R`A 3D surface whose equation has only squares, single powers and constants of \(x,y,z\).`],
    [R`Trace`, R`The curve you get by slicing the surface with a plane like \(z=k\). Traces tell you the shape.`],
    [R`Ellipsoid / hyperboloid / paraboloid / cone`, R`The family names. Which one depends on how many variables are squared and the signs.`]
  ],
  method: [
    R`Move everything to one side and complete any squares (like \(x^2+2x=(x+1)^2-1\)).`,
    R`Count the squared variables. All three squared → ellipsoid, hyperboloid or cone. One not squared → a paraboloid opening along that variable.`,
    R`All squared, right side = 1: zero minus signs = ellipsoid, one = hyperboloid of one sheet, two = two sheets. Right side = 0 = cone.`,
    R`Two squared with the same sign = (elliptic) paraboloid, a bowl. Opposite signs = saddle.`,
    R`Check with a trace: set the odd variable to a constant and see what curve you get.`
  ],
  ex: [
    { t: "Two sheets",
      q: R`Name the surface \(x^2+y^2-z^2=-1\).`,
      steps: [
        ["Make the right side +1.", R`Multiply by \(-1\): \(-x^2-y^2+z^2=1\).`],
        ["Count the minus signs.", R`Two: a hyperboloid of <b>two</b> sheets, around the axis of the positive variable, \(z\).`],
        [R`Check with a trace \(z=k\).`, R`\(x^2+y^2=k^2-1\). For \(|k|\lt1\) this is impossible, so there is a gap between the sheets. ✓`]
      ], a: R`Hyperboloid of two sheets along the \(z\)-axis.` },
    { t: "Exam shape: complete the square",
      q: R`Name \(x^2+2x+y^2-z=0\) and find its vertex.`,
      steps: [
        [R`Complete the square in \(x\).`, R`\(x^2+2x=(x+1)^2-1\).`],
        ["Rewrite.", R`\((x+1)^2+y^2=z+1\).`],
        ["Read it.", R`\(z\) is not squared and the two squares have the same sign: a paraboloid opening up (in \(+z\)).`],
        ["Vertex: where both squares are 0.", R`\(x=-1,\ y=0\), then \(z+1=0\Rightarrow z=-1\).`]
      ], a: R`Circular paraboloid opening upward, vertex \((-1,0,-1)\).` }
  ],
  traps: [
    R`Count minus signs only after the right side is +1.`,
    R`A cone has 0 on the right side. \(x^2+y^2=z^2\) is a cone, not a hyperboloid.`,
    R`Completing the square shifts the center. Don't drop the constant it creates.`
  ]
},

vfn: {
  words: [
    [R`Vector function \(\vec r(t)\)`, R`A position that depends on time: \(\langle x(t),y(t),z(t)\rangle\). As \(t\) runs, it traces a curve.`],
    [R`Velocity \(\vec r\,'(t)\)`, R`Differentiate each component. It points along the curve (the tangent direction).`],
    [R`Speed`, R`The length of the velocity, \(|\vec r\,'(t)|\).`],
    [R`Acceleration \(\vec r\,''(t)\)`, R`The derivative of velocity.`],
    [R`Constant of integration`, R`When you integrate a vector, each component gets its own constant, so the constant is a vector.`]
  ],
  method: [
    R`Differentiate or integrate one component at a time.`,
    R`Integrating: add a constant vector \(\vec C\), then use the given starting value (like \(\vec v(0)\)) to find it.`,
    R`Going from acceleration to position takes two integrations and two starting values.`,
    R`Tangent line at \(t_0\): point \(\vec r(t_0)\), direction \(\vec r\,'(t_0)\).`
  ],
  ex: [
    { t: "Unit tangent of a helix",
      q: R`For \(\vec r(t)=\langle\cos t,\sin t,t\rangle\), find the speed and the unit tangent \(\vec T\).`,
      steps: [
        ["Velocity.", R`\(\vec r\,'=\langle-\sin t,\cos t,1\rangle\).`],
        ["Speed.", R`\(\sqrt{\sin^2t+\cos^2t+1}=\sqrt2\), the same at every time.`],
        ["Divide by the speed.", R`\(\vec T=\frac{1}{\sqrt2}\langle-\sin t,\cos t,1\rangle\).`]
      ], a: R`Speed \(\sqrt2\); \(\vec T=\frac1{\sqrt2}\langle-\sin t,\cos t,1\rangle\).` },
    { t: "Exam shape: from acceleration to position",
      q: R`A ball has \(\vec a(t)=\langle0,0,-10\rangle\), \(\vec v(0)=\langle1,2,3\rangle\), \(\vec r(0)=\langle0,0,0\rangle\). Find \(\vec r(t)\) and where it lands back at \(z=0\).`,
      steps: [
        ["Integrate once.", R`\(\vec v=\langle C_1,\ C_2,\ -10t+C_3\rangle\).`],
        [R`Use \(\vec v(0)\).`, R`At \(t=0\): \(\langle C_1,C_2,C_3\rangle=\langle1,2,3\rangle\). So \(\vec v=\langle1,2,3-10t\rangle\).`],
        ["Integrate again.", R`\(\vec r=\langle t+D_1,\ 2t+D_2,\ 3t-5t^2+D_3\rangle\).`],
        [R`Use \(\vec r(0)=\vec 0\).`, R`All \(D\)'s are 0: \(\vec r=\langle t,2t,3t-5t^2\rangle\).`],
        [R`Back at \(z=0\).`, R`\(3t-5t^2=t(3-5t)=0\Rightarrow t=\tfrac35\) (not the start, \(t=0\)).`],
        ["Position then.", R`\(\left(\tfrac35,\tfrac65,0\right)\).`]
      ], a: R`\(\vec r=\langle t,2t,3t-5t^2\rangle\); lands at \(\left(\tfrac35,\tfrac65,0\right)\) when \(t=\tfrac35\).` }
  ],
  traps: [
    R`Each integration needs its own constant, found from its own starting value. Using \(\vec r(0)\) for the velocity constant is a common mix-up.`,
    R`Speed is a number (a length); velocity is a vector.`,
    R`For a tangent line at a point, first solve for the \(t\) that gives that point.`
  ]
},

arc: {
  words: [
    [R`Arc length \(L\)`, R`How far you travel along the curve: \(\int_a^b|\vec r\,'(t)|\,dt\) (distance = speed × time, added up).`],
    [R`Curvature \(\kappa\)`, R`How sharply the curve bends. A straight line has \(\kappa=0\); a circle of radius \(a\) has \(\kappa=1/a\).`],
    [R`Perfect square`, R`An expression like \(4t^2+4+\frac1{t^2}=\left(2t+\frac1t\right)^2\). Exam arc lengths are built so the square root comes out clean.`]
  ],
  method: [
    R`Differentiate: \(\vec r\,'(t)\).`,
    R`Speed: \(|\vec r\,'|=\sqrt{\dots}\). Look for a perfect square under the root.`,
    R`Integrate the speed from start to end.`,
    R`Curvature: \(\kappa=\frac{|\vec r\,'\times\vec r\,''|}{|\vec r\,'|^3}\). Cross product on top, speed <b>cubed</b> below.`
  ],
  ex: [
    { t: "Exam shape: a perfect square",
      q: R`Find the length of \(\vec r(t)=\langle2t,\ t^2,\ \ln t\rangle\) for \(1\le t\le e\).`,
      steps: [
        ["Differentiate.", R`\(\vec r\,'=\langle2,\ 2t,\ \tfrac1t\rangle\).`],
        ["Square and add.", R`\(4+4t^2+\frac1{t^2}\).`],
        ["Spot the square.", R`\(\left(2t+\frac1t\right)^2=4t^2+4+\frac1{t^2}\). ✓ So the speed is \(2t+\frac1t\).`],
        ["Integrate.", R`\(\int_1^e\left(2t+\frac1t\right)dt=\Big[t^2+\ln t\Big]_1^e\).`],
        ["Evaluate.", R`\((e^2+1)-(1+0)=e^2\).`]
      ], a: R`\(L=e^2\).` },
    { t: "Curvature of a parabola",
      q: R`Find the curvature of \(\vec r=\langle t,t^2,0\rangle\) at \(t=0\) and at \(t=1\).`,
      steps: [
        ["Two derivatives.", R`\(\vec r\,'=\langle1,2t,0\rangle\), \(\vec r\,''=\langle0,2,0\rangle\).`],
        ["Cross product.", R`\(\langle1,2t,0\rangle\times\langle0,2,0\rangle=\langle0,0,2\rangle\), length 2.`],
        [R`At \(t=0\).`, R`Speed 1, so \(\kappa=\frac{2}{1^3}=2\).`],
        [R`At \(t=1\).`, R`Speed \(\sqrt5\), so \(\kappa=\frac{2}{(\sqrt5)^3}=\frac{2}{5\sqrt5}\approx0.18\). Flatter away from the bottom, as the picture says.`]
      ], a: R`\(\kappa(0)=2\), \(\kappa(1)=\frac2{5\sqrt5}\).` }
  ],
  traps: [
    R`The speed is cubed in the curvature formula.`,
    R`If the square root won't simplify, recheck the derivative before trying to integrate something ugly.`,
    R`\(\sqrt{a^2+b^2}\neq a+b\). Only a real perfect square comes out of the root.`
  ]
},

lvl: {
  words: [
    [R`Domain`, R`All the input points \((x,y)\) where the formula makes sense.`],
    [R`Level curve`, R`All points where \(f(x,y)=k\) for one fixed number \(k\): a contour line on a map.`],
    [R`Contour map`, R`Several level curves drawn together, one for each \(k\).`],
    [R`Level surface`, R`For \(f(x,y,z)\): all points where \(f=k\). A surface instead of a curve.`]
  ],
  method: [
    R`<b>Domain:</b> list every restriction: inside a square root \(\ge0\), inside a log \(>0\), a denominator \(\neq0\). Then sketch the overlap.`,
    R`<b>Level curves:</b> set \(f(x,y)=k\) and solve for a familiar shape (line, circle, ellipse, parabola, hyperbola).`,
    R`Undo outer functions first: \(e^{(\dots)}=k\) means \((\dots)=\ln k\); \(\sqrt{(\dots)}=k\) means \((\dots)=k^2\).`
  ],
  ex: [
    { t: "A domain with two rules",
      q: R`Find the domain of \(f(x,y)=\sqrt{9-x^2-y^2}+\ln y\).`,
      steps: [
        ["Square root rule.", R`\(9-x^2-y^2\ge0\Rightarrow x^2+y^2\le9\): the disk of radius 3, edge included.`],
        ["Log rule.", R`\(y>0\): strictly above the x-axis.`],
        ["Overlap.", R`The upper half of the disk, with the circle edge included but the flat edge on the x-axis left out.`]
      ], a: R`\(\{(x,y): x^2+y^2\le9,\ y>0\}\).` },
    { t: "Exam shape: level curves and surfaces",
      q: R`Describe the level curves of \(f=y-x^2\), and the level surfaces of \(g=x^2+y^2+z^2\).`,
      steps: [
        [R`Set \(f=k\).`, R`\(y-x^2=k\Rightarrow y=x^2+k\).`],
        ["Read it.", R`Copies of the parabola \(y=x^2\), shifted up by \(k\) (down if \(k\lt0\)).`],
        [R`Set \(g=k\).`, R`\(x^2+y^2+z^2=k\).`],
        ["Read it.", R`For \(k>0\), spheres of radius \(\sqrt k\) around the origin; \(k=0\) is a single point; \(k\lt0\) is empty.`]
      ], a: R`Parabolas \(y=x^2+k\); spheres of radius \(\sqrt k\).` }
  ],
  traps: [
    R`Log needs strictly positive (\(>0\)); square root allows 0 (\(\ge0\)). The edge is in or out depending on which.`,
    R`Level curves live in the \(xy\)-plane. Don't draw the 3D graph when asked for level curves.`,
    R`When undoing \(e^{(\dots)}=k\), only \(k>0\) gives any curve.`
  ]
},

lim: {
  words: [
    [R`Limit`, R`The value \(f(x,y)\) gets close to as \((x,y)\) gets close to a point, from every direction.`],
    [R`Path`, R`A particular way of approaching the point, like along the x-axis or along \(y=x\).`],
    [R`DNE`, R`"Does not exist": two paths give different values.`],
    [R`Squeeze`, R`If \(|f|\le\) something that goes to 0, then \(f\to0\).`]
  ],
  method: [
    R`Try plugging in. If you get a real number (not \(\frac00\)), that's the limit.`,
    R`Got \(\frac00\)? Try algebra: factor and cancel, or a substitution.`,
    R`Suspect DNE? Try two paths (\(y=0\), \(x=0\), \(y=x\), \(y=x^2\)). Different answers → DNE.`,
    R`Suspect 0? Switch to polar (\(x=r\cos\theta\), \(y=r\sin\theta\)). If what's left is \(r\) times something bounded, the limit is 0.`
  ],
  ex: [
    { t: "Factor and cancel",
      q: R`\(\displaystyle\lim_{(x,y)\to(1,1)}\frac{x^2-y^2}{x-y}\)`,
      steps: [
        ["Plug in.", R`\(\frac{0}{0}\): need algebra.`],
        ["Factor the top.", R`\(x^2-y^2=(x-y)(x+y)\).`],
        ["Cancel.", R`Away from the line \(x=y\), the fraction equals \(x+y\).`],
        ["Plug in now.", R`\(1+1=2\).`]
      ], a: R`2.` },
    { t: "Exam shape: does it exist?",
      q: R`(a) \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}\) (b) \(\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}\)`,
      steps: [
        [R`(a) Path \(y=0\).`, R`\(\frac{0}{x^2}=0\).`],
        [R`(a) Path \(y=x\).`, R`\(\frac{x^2}{2x^2}=\frac12\).`],
        ["(a) Compare.", R`\(0\neq\frac12\), so the limit does not exist.`],
        ["(b) Polar.", R`\(\frac{r^2\cos^2\theta\cdot r\sin\theta}{r^2}=r\cos^2\theta\sin\theta\).`],
        ["(b) Squeeze.", R`\(|\cos^2\theta\sin\theta|\le1\), so the whole thing is at most \(r\) in size, and \(r\to0\).`]
      ], a: R`(a) DNE. (b) 0.` }
  ],
  traps: [
    R`Two paths agreeing doesn't prove the limit exists. Agreement is only a hint; use polar or the squeeze to prove it.`,
    R`After switching to polar, the answer must not depend on \(\theta\).`,
    R`Plug in first. Many exam limits are just continuous functions.`
  ]
},

pd: {
  words: [
    [R`Partial derivative \(f_x\)`, R`The rate \(f\) changes when only \(x\) moves. Treat every other letter as a constant number.`],
    [R`\(f_{xy}\)`, R`Differentiate by \(x\), then by \(y\).`],
    [R`Clairaut's theorem`, R`For nice functions, \(f_{xy}=f_{yx}\): the order doesn't matter. Use it to check your work.`]
  ],
  method: [
    R`Pick the variable. Circle every other letter: those are constants now.`,
    R`Use the usual Calc 1 rules (product, chain). A term with no copy of your variable differentiates to 0.`,
    R`For second partials, differentiate the first answer again.`,
    R`Check mixed partials by doing them in the other order.`
  ],
  ex: [
    { t: "Product and chain rule together",
      q: R`Find \(f_x\) and \(f_y\) for \(f=xe^{xy}\).`,
      steps: [
        [R`\(f_x\): \(x\) appears twice, so use the product rule.`, R`\(f_x=(1)e^{xy}+x\cdot\frac{\partial}{\partial x}e^{xy}\).`],
        [R`Chain rule on \(e^{xy}\) (with \(y\) constant).`, R`\(\frac{\partial}{\partial x}e^{xy}=ye^{xy}\). So \(f_x=e^{xy}+xye^{xy}\).`],
        [R`\(f_y\): now \(x\) is a constant multiplier.`, R`\(f_y=x\cdot xe^{xy}=x^2e^{xy}\).`]
      ], a: R`\(f_x=e^{xy}(1+xy)\), \(f_y=x^2e^{xy}\).` },
    { t: "Exam shape: a mixed partial, checked both ways",
      q: R`Find \(f_{xy}\) for \(f=x^3y^2+\sin(xy)\).`,
      steps: [
        [R`\(f_x\).`, R`\(3x^2y^2+y\cos(xy)\).`],
        [R`Differentiate that by \(y\). First term.`, R`\(6x^2y\).`],
        [R`Second term: product rule in \(y\).`, R`\(\frac{\partial}{\partial y}[y\cos(xy)]=\cos(xy)-xy\sin(xy)\).`],
        ["Total.", R`\(f_{xy}=6x^2y+\cos(xy)-xy\sin(xy)\).`],
        ["Check the other order.", R`\(f_y=2x^3y+x\cos(xy)\); then \(f_{yx}=6x^2y+\cos(xy)-xy\sin(xy)\). Same. ✓`]
      ], a: R`\(6x^2y+\cos(xy)-xy\sin(xy)\).` }
  ],
  traps: [
    R`\(\frac{\partial}{\partial x}\sin(xy)=y\cos(xy)\): the chain rule brings out the \(y\).`,
    R`A product of two things that <b>both</b> contain your variable needs the product rule.`,
    R`Terms without your variable are constants, and their derivative is 0, not themselves.`
  ]
},

chain: {
  words: [
    [R`Tree diagram`, R`A picture: \(z\) at the top, its variables below, their variables below that. Each path down is one term of the chain rule.`],
    [R`Implicit function`, R`\(z\) defined by an equation \(F(x,y,z)=0\) instead of a formula \(z=\dots\)`],
    [R`\(\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}\)`, R`The shortcut for implicit partial derivatives.`]
  ],
  method: [
    R`Draw the tree. For \(\frac{\partial z}{\partial r}\), follow every path from \(z\) down to \(r\).`,
    R`Multiply the derivatives along each path; add the paths.`,
    R`Write the answer in the bottom variables (substitute \(x=\dots\), \(y=\dots\)).`,
    R`Implicit: move everything to one side to get \(F=0\), then use \(-F_x/F_z\) (or \(-F_y/F_z\)).`
  ],
  ex: [
    { t: "The chain rule in polar",
      q: R`\(z=x^2+y^2\) with \(x=r\cos\theta\), \(y=r\sin\theta\). Find \(\frac{\partial z}{\partial r}\).`,
      steps: [
        [R`Two paths from \(z\) to \(r\).`, R`Through \(x\) and through \(y\): \(z_r=z_x\,x_r+z_y\,y_r\).`],
        ["The pieces.", R`\(z_x=2x\), \(x_r=\cos\theta\), \(z_y=2y\), \(y_r=\sin\theta\).`],
        ["Combine.", R`\(2x\cos\theta+2y\sin\theta\).`],
        ["Substitute.", R`\(2r\cos^2\theta+2r\sin^2\theta=2r\).`],
        ["Sense check.", R`\(z=r^2\) in polar, and \(\frac{d}{dr}r^2=2r\). ✓`]
      ], a: R`\(\frac{\partial z}{\partial r}=2r\).` },
    { t: "Exam shape: implicit differentiation",
      q: R`\(x^2z+yz^3=10\) defines \(z\) near \((1,1,2)\). Find \(\frac{\partial z}{\partial x}\) there.`,
      steps: [
        [R`Make \(F=0\).`, R`\(F=x^2z+yz^3-10\). Check the point: \(2+8-10=0\). ✓`],
        [R`\(F_x\) (y, z constant).`, R`\(2xz\).`],
        [R`\(F_z\) (x, y constant).`, R`\(x^2+3yz^2\).`],
        ["Shortcut.", R`\(\frac{\partial z}{\partial x}=-\frac{2xz}{x^2+3yz^2}\).`],
        [R`Plug in \((1,1,2)\).`, R`\(-\frac{4}{1+12}=-\frac4{13}\).`]
      ], a: R`\(-\frac4{13}\).` }
  ],
  traps: [
    R`The minus sign in \(-F_x/F_z\) is easy to drop.`,
    R`Every path in the tree counts. Missing one path loses a whole term.`,
    R`Plug numbers in at the end, after all derivatives are taken.`
  ]
},

grad: {
  words: [
    [R`Gradient \(\nabla f\)`, R`The vector of partial derivatives \(\langle f_x,f_y\rangle\). It points uphill, the steepest way.`],
    [R`Directional derivative \(D_{\vec u}f\)`, R`The slope when you walk in direction \(\vec u\): \(\nabla f\cdot\vec u\), with \(\vec u\) a <b>unit</b> vector.`],
    [R`Maximum rate`, R`The biggest possible slope, \(|\nabla f|\), in the direction of \(\nabla f\).`]
  ],
  method: [
    R`Compute \(\nabla f\) and plug in the point.`,
    R`Make the direction a unit vector: divide by its length.`,
    R`Dot them: \(D_{\vec u}f=\nabla f\cdot\vec u\).`,
    R`Fastest increase: along \(\nabla f\), rate \(|\nabla f|\). Fastest decrease: along \(-\nabla f\). No change: perpendicular to \(\nabla f\).`
  ],
  ex: [
    { t: "Exam shape: every gradient question at once",
      q: R`\(f=x^2y+y^3\) at \((1,2)\). Find (a) the rate of change toward \(\langle1,1\rangle\), (b) the maximum rate and its direction, (c) a direction of no change.`,
      steps: [
        ["Gradient.", R`\(\nabla f=\langle2xy,\ x^2+3y^2\rangle\). At \((1,2)\): \(\langle4,13\rangle\).`],
        ["(a) Unit direction.", R`\(|\langle1,1\rangle|=\sqrt2\), so \(\vec u=\langle\tfrac1{\sqrt2},\tfrac1{\sqrt2}\rangle\).`],
        ["(a) Dot.", R`\(\frac{4+13}{\sqrt2}=\frac{17}{\sqrt2}\approx12.0\).`],
        ["(b) Maximum rate.", R`\(|\nabla f|=\sqrt{16+169}=\sqrt{185}\approx13.6\), in direction \(\langle4,13\rangle\).`],
        [R`(c) Perpendicular to \(\langle4,13\rangle\).`, R`Swap and change one sign: \(\langle13,-4\rangle\). Check: \(52-52=0\). ✓`]
      ], a: R`(a) \(17/\sqrt2\). (b) \(\sqrt{185}\) along \(\langle4,13\rangle\). (c) \(\pm\langle13,-4\rangle\).` }
  ],
  traps: [
    R`Forgetting to make the direction a unit vector. The most common gradient mistake.`,
    R`The maximum rate is a number (\(|\nabla f|\)); the direction is a vector (\(\nabla f\)). Read which one is asked.`,
    R`Plug the point into the gradient, not into \(f\).`
  ]
},

tp: {
  words: [
    [R`Tangent plane`, R`The flat plane that just touches the surface at a point, like a sheet of paper laid on a ball.`],
    [R`Normal line`, R`The line through the point perpendicular to the tangent plane.`],
    [R`Linearization`, R`Using the tangent plane's height as an approximation for \(f\) near the point.`]
  ],
  method: [
    R`Surface given as \(z=f(x,y)\): \(z-z_0=f_x(x-x_0)+f_y(y-y_0)\), partials at the point.`,
    R`Surface given as \(F(x,y,z)=k\): the normal is \(\nabla F\) at the point. Plane: \(F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0\).`,
    R`Normal line: point plus \(t\) times the same normal.`,
    R`Approximation: plug the nearby point into the tangent plane, not into \(f\).`
  ],
  ex: [
    { t: "Graph form, and an approximation",
      q: R`Find the tangent plane to \(z=x^2y\) at \((2,1,4)\), and use it to estimate \(f(2.1,\,0.9)\).`,
      steps: [
        ["Partials at the point.", R`\(f_x=2xy=4\), \(f_y=x^2=4\).`],
        ["Plane.", R`\(z-4=4(x-2)+4(y-1)\).`],
        ["Estimate.", R`\(z\approx4+4(0.1)+4(-0.1)=4\).`],
        ["Compare.", R`The real value is \(4.41\cdot0.9=3.969\). Close, as expected so near the point.`]
      ], a: R`\(z-4=4(x-2)+4(y-1)\); \(f(2.1,0.9)\approx4\).` },
    { t: "Exam shape: a level surface",
      q: R`Find the tangent plane and normal line to \(xyz=6\) at \((1,2,3)\).`,
      steps: [
        [R`Gradient of \(F=xyz\).`, R`\(\nabla F=\langle yz,\ xz,\ xy\rangle\).`],
        ["At the point.", R`\(\langle6,3,2\rangle\).`],
        ["Plane.", R`\(6(x-1)+3(y-2)+2(z-3)=0\Rightarrow6x+3y+2z=18\).`],
        ["Check.", R`\(6+6+6=18\). ✓`],
        ["Normal line.", R`\(\langle1+6t,\ 2+3t,\ 3+2t\rangle\).`]
      ], a: R`\(6x+3y+2z=18\); line \(\langle1+6t,2+3t,3+2t\rangle\).` }
  ],
  traps: [
    R`Use the right formula for the form you're given: \(z=f(x,y)\) or \(F(x,y,z)=k\).`,
    R`Evaluate the partials at the point before writing the plane.`,
    R`A plane is horizontal where both \(f_x\) and \(f_y\) are 0.`
  ]
},

ext: {
  words: [
    [R`Critical point`, R`Where \(f_x=0\) and \(f_y=0\) (or one doesn't exist). Peaks, valleys and saddles can only be here.`],
    [R`\(D=f_{xx}f_{yy}-f_{xy}^2\)`, R`The second-derivative test number.`],
    [R`Saddle point`, R`Uphill in one direction, downhill in another (like a horse saddle).`],
    [R`Absolute max / min`, R`The highest / lowest value on a whole region, edges included.`]
  ],
  method: [
    R`Solve \(f_x=0\) and \(f_y=0\) together. Factor; split into cases.`,
    R`At each point: \(D>0\) and \(f_{xx}>0\) → local min; \(D>0\) and \(f_{xx}\lt0\) → local max; \(D\lt0\) → saddle; \(D=0\) → no conclusion.`,
    R`<b>Closed region (absolute):</b> list the critical points inside, then each edge as a one-variable problem, plus the corners.`,
    R`Evaluate \(f\) at every candidate. Biggest = absolute max; smallest = absolute min.`
  ],
  ex: [
    { t: "Classify the critical points",
      q: R`Find and classify the critical points of \(f=x^3-3x+y^2\).`,
      steps: [
        ["Partials.", R`\(f_x=3x^2-3\), \(f_y=2y\).`],
        ["Set both to 0.", R`\(x^2=1\Rightarrow x=\pm1\); \(y=0\). Points \((1,0)\) and \((-1,0)\).`],
        ["Second partials.", R`\(f_{xx}=6x\), \(f_{yy}=2\), \(f_{xy}=0\), so \(D=12x\).`],
        [R`\((1,0)\).`, R`\(D=12>0\), \(f_{xx}=6>0\): local min, \(f=1-3+0=-2\).`],
        [R`\((-1,0)\).`, R`\(D=-12\lt0\): saddle.`]
      ], a: R`Local min at \((1,0)\) (value −2); saddle at \((-1,0)\).` },
    { t: "Exam shape: absolute extrema on a square",
      q: R`Find the absolute max and min of \(f=x^2+y^2-2x-4y\) on the square \(0\le x\le3\), \(0\le y\le3\).`,
      steps: [
        ["Inside.", R`\(f_x=2x-2=0\), \(f_y=2y-4=0\Rightarrow(1,2)\), which is inside. \(f(1,2)=-5\).`],
        [R`Edge \(y=0\): \(x^2-2x\).`, R`Its derivative is 0 at \(x=1\): \(f(1,0)=-1\).`],
        [R`Edge \(y=3\): \(x^2-2x-3\).`, R`At \(x=1\): \(f(1,3)=-4\).`],
        [R`Edge \(x=0\): \(y^2-4y\).`, R`At \(y=2\): \(f(0,2)=-4\).`],
        [R`Edge \(x=3\): \(y^2-4y+3\).`, R`At \(y=2\): \(f(3,2)=-1\).`],
        ["Corners.", R`\(f(0,0)=0\), \(f(3,0)=3\), \(f(0,3)=-3\), \(f(3,3)=0\).`],
        ["Compare all candidates.", R`Largest 3, smallest −5.`]
      ], a: R`Absolute max 3 at \((3,0)\); absolute min −5 at \((1,2)\).` }
  ],
  traps: [
    R`Forgetting the corners on a closed region.`,
    R`\(D\lt0\) means saddle no matter what \(f_{xx}\) is.`,
    R`When factoring \(f_x=0\), keep every case (\(x=0\) <b>or</b> ...). Dividing by a variable loses points.`
  ]
},

lag: {
  words: [
    [R`Constraint \(g=k\)`, R`The curve or surface you must stay on.`],
    [R`Lagrange multiplier \(\lambda\)`, R`A helper unknown. At the best point, \(\nabla f\) and \(\nabla g\) are parallel: \(\nabla f=\lambda\nabla g\).`]
  ],
  method: [
    R`Write \(\nabla f=\lambda\nabla g\) component by component, plus the constraint \(g=k\).`,
    R`Solve each component for \(x\), \(y\) (and \(z\)) in terms of \(\lambda\), or divide two equations to eliminate \(\lambda\).`,
    R`Substitute into the constraint and solve.`,
    R`Evaluate \(f\) at every solution. Largest = max, smallest = min.`
  ],
  ex: [
    { t: "A product on a circle",
      q: R`Find the max and min of \(f=xy\) on \(x^2+y^2=8\).`,
      steps: [
        ["Gradients.", R`\(\nabla f=\langle y,x\rangle\), \(\nabla g=\langle2x,2y\rangle\).`],
        ["Equations.", R`\(y=2\lambda x\) and \(x=2\lambda y\).`],
        [R`Eliminate \(\lambda\).`, R`Multiply the first by \(y\) and the second by \(x\): \(y^2=2\lambda xy=x^2\). So \(y=\pm x\).`],
        ["Constraint.", R`\(x^2+x^2=8\Rightarrow x=\pm2\). Points \((2,2),(-2,-2),(2,-2),(-2,2)\).`],
        ["Evaluate.", R`\(f=4\) at the first two, \(-4\) at the last two.`]
      ], a: R`Max 4, min −4.` },
    { t: "Exam shape: closest point on a plane",
      q: R`Minimize \(f=x^2+y^2+z^2\) on the plane \(x+2y+3z=14\).`,
      steps: [
        ["Gradients.", R`\(\langle2x,2y,2z\rangle=\lambda\langle1,2,3\rangle\).`],
        ["Solve each.", R`\(x=\tfrac\lambda2\), \(y=\lambda\), \(z=\tfrac{3\lambda}2\).`],
        ["Constraint.", R`\(\tfrac\lambda2+2\lambda+\tfrac{9\lambda}2=7\lambda=14\Rightarrow\lambda=2\).`],
        ["Point.", R`\((1,2,3)\).`],
        ["Value.", R`\(f=1+4+9=14\). (The closest distance is \(\sqrt{14}\).)`]
      ], a: R`Minimum 14 at \((1,2,3)\).` }
  ],
  traps: [
    R`Dividing by \(x\) or \(y\) can lose the solutions where they are 0. Check those cases separately.`,
    R`The constraint equation is part of the system. Without it, you can't find \(\lambda\).`,
    R`\(\lambda\) itself is not the answer; evaluate \(f\).`
  ]
},

dbl: {
  words: [
    [R`Double integral \(\iint_Df\,dA\)`, R`Adds up \(f\) over a flat region \(D\). If \(f\ge0\), it's the volume under the surface \(z=f\).`],
    [R`\(dA\)`, R`A tiny piece of area: \(dx\,dy\) or \(dy\,dx\).`],
    [R`Iterated integral`, R`Do the inside integral first, treating the outside variable as a constant, then the outside one.`],
    [R`Type I region`, R`Bounded by \(x=a\), \(x=b\), and two curves \(y=g_1(x)\) (bottom) and \(y=g_2(x)\) (top).`]
  ],
  method: [
    R`Sketch the region. Find where the boundary curves cross.`,
    R`Outside limits: numbers. Inside limits: may depend on the outside variable (bottom curve to top curve).`,
    R`Integrate the inside, holding the outside variable fixed.`,
    R`Integrate the result over the outside limits.`
  ],
  ex: [
    { t: "Inside first",
      q: R`\(\displaystyle\int_0^1\!\!\int_0^2 6xy^2\,dy\,dx\)`,
      steps: [
        [R`Inside: \(y\) moves, \(x\) is a constant.`, R`\(\int_0^26xy^2\,dy=6x\Big[\tfrac{y^3}3\Big]_0^2=6x\cdot\tfrac83=16x\).`],
        ["Outside.", R`\(\int_0^116x\,dx=8x^2\Big|_0^1=8\).`]
      ], a: R`8.` },
    { t: "Exam shape: a region between two curves",
      q: R`Compute \(\iint_Dx\,dA\) where \(D\) is between \(y=x^2\) and \(y=x\).`,
      steps: [
        ["Where do they cross?", R`\(x^2=x\Rightarrow x=0\) or \(x=1\).`],
        ["Which is on top?", R`At \(x=\tfrac12\): \(x=0.5\) vs \(x^2=0.25\). So \(y=x\) is the top.`],
        ["Set up.", R`\(\int_0^1\!\int_{x^2}^{x}x\,dy\,dx\).`],
        ["Inside.", R`\(x\cdot(x-x^2)=x^2-x^3\).`],
        ["Outside.", R`\(\tfrac13-\tfrac14=\tfrac1{12}\).`]
      ], a: R`\(\tfrac1{12}\).` }
  ],
  traps: [
    R`The outside limits must be numbers. A variable in an outside limit means the order is wrong.`,
    R`Check which curve is on top by plugging in a point between the crossings.`,
    R`\(dy\,dx\) means \(y\) is inside. The order of the d's matches the order of the limits, inside first.`
  ]
},

ord: {
  words: [
    [R`Reversing the order`, R`Rewriting \(\int\!\int\dots dy\,dx\) as \(\int\!\int\dots dx\,dy\) over the same region.`],
    [R`Why bother`, R`Some inside integrals (like \(\int e^{y^2}dy\) or \(\int\sin(y^2)dy\)) have no formula. Switching the order makes them easy.`]
  ],
  method: [
    R`Read the region from the limits: write the inequalities, like \(0\le x\le4\), \(\sqrt x\le y\le2\).`,
    R`Sketch it. Label the curves and corners.`,
    R`Slice the other way: the new outside variable runs between numbers (the region's full span).`,
    R`For each value of it, find where the inside variable enters and leaves the region. Solve the curves for that variable.`
  ],
  ex: [
    { t: "Read, sketch, flip",
      q: R`Reverse the order: \(\displaystyle\int_0^4\!\!\int_{\sqrt x}^{2}f\,dy\,dx\).`,
      steps: [
        ["Inequalities.", R`\(0\le x\le4\) and \(\sqrt x\le y\le2\).`],
        ["Sketch.", R`The region is above the curve \(y=\sqrt x\) and below \(y=2\). They meet at \((4,2)\). It touches the y-axis.`],
        [R`New outside: \(y\).`, R`\(y\) runs from 0 to 2.`],
        [R`New inside: \(x\).`, R`For a fixed \(y\), \(x\) goes from 0 (the y-axis) to the curve. Solve \(y=\sqrt x\Rightarrow x=y^2\).`],
        ["Write it.", R`\(\displaystyle\int_0^2\!\!\int_0^{y^2}f\,dx\,dy\).`]
      ], a: R`\(\int_0^2\int_0^{y^2}f\,dx\,dy\).` },
    { t: "Exam shape: impossible until flipped",
      q: R`Evaluate \(\displaystyle\int_0^1\!\!\int_x^1\sin(y^2)\,dy\,dx\).`,
      steps: [
        ["Why flip?", R`\(\int\sin(y^2)\,dy\) has no elementary formula.`],
        ["Region.", R`\(0\le x\le1\), \(x\le y\le1\): the triangle above the line \(y=x\).`],
        ["Flip.", R`\(y\) from 0 to 1; for each \(y\), \(x\) from 0 to \(y\): \(\int_0^1\!\int_0^y\sin(y^2)\,dx\,dy\).`],
        [R`Inside (nothing depends on \(x\)).`, R`\(y\sin(y^2)\).`],
        [R`Outside: substitute \(u=y^2\), \(du=2y\,dy\).`, R`\(\int_0^1y\sin(y^2)dy=\Big[-\tfrac12\cos(y^2)\Big]_0^1=\tfrac12(1-\cos1)\).`]
      ], a: R`\(\tfrac12(1-\cos1)\approx0.23\).` }
  ],
  traps: [
    R`Always sketch. Flipping limits by algebra alone is where most errors happen.`,
    R`The new outside limits are the full range of the new outside variable over the whole region.`,
    R`The flip gives the integrand an extra factor (here \(y\)) that makes the substitution work. If it doesn't appear, recheck.`
  ]
},

pol: {
  words: [
    [R`Polar coordinates \((r,\theta)\)`, R`\(r\) is the distance from the origin; \(\theta\) the angle from the positive x-axis. \(x=r\cos\theta\), \(y=r\sin\theta\), \(x^2+y^2=r^2\).`],
    [R`\(dA=r\,dr\,d\theta\)`, R`The area piece in polar. The extra \(r\) is there because slices farther out are wider.`]
  ],
  method: [
    R`Sketch the region. Use polar when it's a disk, ring, or wedge, or the integrand has \(x^2+y^2\).`,
    R`Find the \(\theta\) range (which angles the region covers) and the \(r\) range (from the inner edge to the outer edge).`,
    R`Replace \(x^2+y^2\) with \(r^2\), and \(dA\) with \(r\,dr\,d\theta\).`,
    R`Integrate \(r\) first, then \(\theta\).`
  ],
  ex: [
    { t: "A ring",
      q: R`\(\iint_D(x^2+y^2)\,dA\), with \(D\) the ring \(1\le x^2+y^2\le4\).`,
      steps: [
        ["Limits.", R`\(1\le r\le2\), \(0\le\theta\le2\pi\).`],
        ["Convert.", R`\(x^2+y^2=r^2\), times the extra \(r\): \(\int_0^{2\pi}\!\int_1^2r^3\,dr\,d\theta\).`],
        ["Inside.", R`\(\Big[\tfrac{r^4}4\Big]_1^2=\tfrac{16-1}4=\tfrac{15}4\).`],
        ["Outside.", R`\(2\pi\cdot\tfrac{15}4=\tfrac{15\pi}2\).`]
      ], a: R`\(\tfrac{15\pi}2\).` },
    { t: "Exam shape: convert x-y limits",
      q: R`Evaluate \(\displaystyle\int_0^1\!\!\int_0^{\sqrt{1-x^2}}\sqrt{x^2+y^2}\,dy\,dx\).`,
      steps: [
        ["Read the region.", R`\(y\) from 0 up to \(\sqrt{1-x^2}\) (the top half of the unit circle), with \(0\le x\le1\): the quarter disk in the first quadrant.`],
        ["Polar limits.", R`\(0\le r\le1\), \(0\le\theta\le\frac\pi2\).`],
        ["Integrand.", R`\(\sqrt{x^2+y^2}=r\), times the extra \(r\): \(r^2\).`],
        ["Inside.", R`\(\int_0^1r^2dr=\tfrac13\).`],
        ["Outside.", R`\(\tfrac\pi2\cdot\tfrac13=\tfrac\pi6\).`]
      ], a: R`\(\tfrac\pi6\).` }
  ],
  traps: [
    R`Forgetting the extra \(r\) in \(dA\). It's in every polar integral.`,
    R`A quarter disk is \(0\) to \(\frac\pi2\), not \(0\) to \(2\pi\). Sketch to get the angles.`,
    R`\(\sqrt{x^2+y^2}=r\), not \(r^2\).`
  ]
},

tri: {
  words: [
    [R`Triple integral \(\iiint_Ef\,dV\)`, R`Adds \(f\) over a solid \(E\). With \(f=1\) it gives the volume.`],
    [R`\(dV\)`, R`A tiny piece of volume, \(dx\,dy\,dz\) in some order.`],
    [R`Projection`, R`The solid's "shadow" on the xy-plane. It gives the outer two sets of limits.`]
  ],
  method: [
    R`Inside limits (\(z\)): from the bottom surface to the top surface.`,
    R`Project the solid onto the xy-plane to get a flat region \(D\).`,
    R`Set up the outer double integral over \(D\), as in a double integral.`,
    R`Integrate inside out, one variable at a time.`
  ],
  ex: [
    { t: "A box",
      q: R`\(\iiint_Ez\,dV\), with \(E\): \(0\le x\le1\), \(0\le y\le2\), \(0\le z\le3\).`,
      steps: [
        ["All limits are numbers, so the integral splits.", R`\(\int_0^1dx\cdot\int_0^2dy\cdot\int_0^3z\,dz\).`],
        ["Each factor.", R`\(1\cdot2\cdot\tfrac92\).`],
        ["Multiply.", R`\(9\).`]
      ], a: R`9.` },
    { t: "Exam shape: a tetrahedron",
      q: R`Find the volume of the solid in the first octant under the plane \(x+y+z=1\).`,
      steps: [
        [R`\(z\) limits.`, R`From \(z=0\) up to the plane: \(z=1-x-y\).`],
        ["Shadow on the xy-plane.", R`Set \(z=0\): the triangle \(x\ge0\), \(y\ge0\), \(x+y\le1\). So \(0\le x\le1\), \(0\le y\le1-x\).`],
        ["Inside.", R`\(\int_0^{1-x-y}dz=1-x-y\).`],
        ["Middle.", R`\(\int_0^{1-x}(1-x-y)\,dy=\frac{(1-x)^2}2\).`],
        ["Outside.", R`\(\int_0^1\frac{(1-x)^2}2dx=\frac16\).`]
      ], a: R`\(\tfrac16\).` }
  ],
  traps: [
    R`The shadow region comes from setting the inner variable to its bottom value (usually \(z=0\)) or from where top and bottom meet.`,
    R`Only the innermost limits may contain two variables.`,
    R`In the middle integral, \(1-x\) is a constant. Treat it like a number.`
  ]
},

cyl: {
  words: [
    [R`Cylindrical coordinates \((r,\theta,z)\)`, R`Polar coordinates in the xy-plane plus the usual height \(z\).`],
    [R`\(dV=r\,dz\,dr\,d\theta\)`, R`The volume piece. The extra \(r\) comes from polar.`]
  ],
  method: [
    R`Use it when the solid is round around the z-axis (cylinders, paraboloids, cones with \(x^2+y^2\)).`,
    R`\(z\) limits: bottom surface to top surface, written with \(r\).`,
    R`\(r\) and \(\theta\) limits: the shadow on the xy-plane, in polar.`,
    R`Remember the extra \(r\). Integrate \(z\), then \(r\), then \(\theta\).`
  ],
  ex: [
    { t: "A solid cylinder",
      q: R`\(\iiint_E(x^2+y^2)\,dV\), with \(E\): \(x^2+y^2\le4\), \(0\le z\le3\).`,
      steps: [
        ["Limits.", R`\(0\le z\le3\), \(0\le r\le2\), \(0\le\theta\le2\pi\).`],
        [R`Integrand with the extra \(r\).`, R`\(r^2\cdot r=r^3\).`],
        ["Everything splits.", R`\(\int_0^{2\pi}d\theta\cdot\int_0^2r^3dr\cdot\int_0^3dz=2\pi\cdot4\cdot3\).`]
      ], a: R`\(24\pi\).` },
    { t: "Exam shape: volume under a paraboloid",
      q: R`Find the volume inside \(x^2+y^2=1\), above \(z=0\) and below \(z=4-x^2-y^2\).`,
      steps: [
        ["Top surface in cylindrical.", R`\(z=4-r^2\).`],
        ["Limits.", R`\(0\le z\le4-r^2\), \(0\le r\le1\), \(0\le\theta\le2\pi\).`],
        ["Inside.", R`\(\int_0^{4-r^2}dz=4-r^2\).`],
        [R`Middle (with the extra \(r\)).`, R`\(\int_0^1(4-r^2)r\,dr=2-\tfrac14=\tfrac74\).`],
        ["Outside.", R`\(2\pi\cdot\tfrac74=\tfrac{7\pi}2\).`]
      ], a: R`\(\tfrac{7\pi}2\).` }
  ],
  traps: [
    R`Forgetting the extra \(r\).`,
    R`When two surfaces bound the solid, set them equal to find the \(r\) where they meet.`,
    R`Write the \(z\) limits with \(r\), not \(x\) and \(y\).`
  ]
},

sph: {
  words: [
    [R`Spherical coordinates \((\rho,\phi,\theta)\)`, R`\(\rho\) = distance from the origin. \(\phi\) = angle down from the positive z-axis (0 to \(\pi\)). \(\theta\) = the usual polar angle.`],
    [R`Conversions`, R`\(z=\rho\cos\phi\), \(x^2+y^2+z^2=\rho^2\).`],
    [R`\(dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta\)`, R`The volume piece. Don't forget \(\rho^2\sin\phi\).`]
  ],
  method: [
    R`Use it for balls, spherical shells and cones (\(\phi=\) constant).`,
    R`\(\rho\) range: from the inner sphere to the outer one.`,
    R`\(\phi\) range: 0 to \(\pi\) is all of it; 0 to \(\frac\pi2\) is the top half; a cone \(z=\sqrt{x^2+y^2}\) is \(\phi=\frac\pi4\).`,
    R`Multiply by \(\rho^2\sin\phi\). The integral often splits into three one-variable integrals.`
  ],
  ex: [
    { t: "Volume of a ball",
      q: R`Show that a ball of radius \(a\) has volume \(\frac43\pi a^3\).`,
      steps: [
        ["Limits.", R`\(0\le\rho\le a\), \(0\le\phi\le\pi\), \(0\le\theta\le2\pi\).`],
        ["Split.", R`\(\int_0^{2\pi}d\theta\cdot\int_0^\pi\sin\phi\,d\phi\cdot\int_0^a\rho^2d\rho\).`],
        ["Each factor.", R`\(2\pi\), \(\big[-\cos\phi\big]_0^\pi=2\), \(\tfrac{a^3}3\).`],
        ["Multiply.", R`\(2\pi\cdot2\cdot\tfrac{a^3}3=\tfrac43\pi a^3\). ✓`]
      ], a: R`\(\tfrac43\pi a^3\).` },
    { t: "Exam shape: upper half-ball",
      q: R`\(\iiint_Ez\,dV\), \(E\) = the top half of the unit ball.`,
      steps: [
        ["Limits.", R`\(0\le\rho\le1\), \(0\le\phi\le\frac\pi2\) (top half), \(0\le\theta\le2\pi\).`],
        ["Integrand.", R`\(z=\rho\cos\phi\), times \(\rho^2\sin\phi\): \(\rho^3\cos\phi\sin\phi\).`],
        ["Split.", R`\(\int_0^{2\pi}d\theta\cdot\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi\cdot\int_0^1\rho^3d\rho\).`],
        ["Each factor.", R`\(2\pi\), \(\tfrac12\), \(\tfrac14\).`],
        ["Multiply.", R`\(\tfrac\pi4\).`]
      ], a: R`\(\tfrac\pi4\).` }
  ],
  traps: [
    R`\(\phi\) is measured from the <b>z-axis</b>, not the xy-plane.`,
    R`\(\phi\) only goes up to \(\pi\), not \(2\pi\).`,
    R`It's \(\rho^2\sin\phi\), not \(\rho\sin\phi\) or \(\rho^2\cos\phi\).`
  ]
},

com: {
  words: [
    [R`Density \(\rho(x,y)\)`, R`Mass per unit area at each point.`],
    [R`Mass \(m\)`, R`\(\iint_D\rho\,dA\).`],
    [R`Moments \(M_y\), \(M_x\)`, R`\(M_y=\iint x\rho\,dA\), \(M_x=\iint y\rho\,dA\). Note the swap: \(M_y\) has an \(x\).`],
    [R`Center of mass \((\bar x,\bar y)\)`, R`The balance point: \(\bar x=M_y/m\), \(\bar y=M_x/m\).`]
  ],
  method: [
    R`Mass: integrate \(\rho\).`,
    R`\(\bar x\): integrate \(x\rho\), divide by \(m\). \(\bar y\): integrate \(y\rho\), divide by \(m\).`,
    R`Use symmetry: if the region and the density are both symmetric about a line, the center of mass is on that line.`
  ],
  ex: [
    { t: "A triangle, constant density",
      q: R`Find the center of mass of the triangle with corners \((0,0)\), \((1,0)\), \((0,1)\), with \(\rho=1\).`,
      steps: [
        ["Mass = area.", R`\(m=\tfrac12\).`],
        [R`\(M_y\).`, R`\(\int_0^1\!\int_0^{1-x}x\,dy\,dx=\int_0^1x(1-x)\,dx=\tfrac12-\tfrac13=\tfrac16\).`],
        [R`\(\bar x\).`, R`\(\frac{1/6}{1/2}=\tfrac13\).`],
        [R`\(\bar y\) by symmetry.`, R`The triangle is symmetric across \(y=x\), so \(\bar y=\tfrac13\).`]
      ], a: R`\(\left(\tfrac13,\tfrac13\right)\).` },
    { t: "Exam shape: density that varies",
      q: R`Rectangle \(0\le x\le2\), \(0\le y\le1\), density \(\rho=y\). Find the center of mass.`,
      steps: [
        ["Mass.", R`\(\int_0^2\!\int_0^1y\,dy\,dx=2\cdot\tfrac12=1\).`],
        [R`\(M_x\) (the \(y\) one).`, R`\(\int_0^2\!\int_0^1y\cdot y\,dy\,dx=2\cdot\tfrac13=\tfrac23\). So \(\bar y=\tfrac23\).`],
        [R`\(M_y\).`, R`\(\int_0^2\!\int_0^1x\,y\,dy\,dx=2\cdot\tfrac12=1\). So \(\bar x=1\).`],
        ["Sense check.", R`\(\bar x=1\) is the middle (the density doesn't depend on \(x\)), and \(\bar y\) is above the middle because the top is heavier. ✓`]
      ], a: R`\(\left(1,\tfrac23\right)\).` }
  ],
  traps: [
    R`\(M_y\) uses \(x\) and \(M_x\) uses \(y\). Mixing them up swaps your answer.`,
    R`Don't forget to multiply by the density inside every moment.`,
    R`Divide by the mass at the end.`
  ]
},

vf: {
  words: [
    [R`Vector field \(\mathbf F\)`, R`An arrow attached to every point, like wind on a weather map: \(\mathbf F(x,y)=\langle P,Q\rangle\).`],
    [R`Gradient field`, R`A field that is the gradient of some function: \(\mathbf F=\nabla f\).`],
    [R`Level curve`, R`\(f=c\). A gradient field is perpendicular to the level curves of its \(f\).`]
  ],
  method: [
    R`To draw: plug in a few points and draw each arrow there.`,
    R`To build a gradient field: take the partial derivatives of \(f\).`,
    R`To find a field perpendicular to a family of curves: write the curves as \(f=c\); the answer is \(\nabla f\).`
  ],
  ex: [
    { t: "A gradient field",
      q: R`Find the gradient field of \(f=x^2y\) and its arrow at \((1,2)\).`,
      steps: [
        ["Partials.", R`\(f_x=2xy\), \(f_y=x^2\).`],
        ["Field.", R`\(\nabla f=\langle2xy,\ x^2\rangle\).`],
        [R`At \((1,2)\).`, R`\(\langle4,1\rangle\): mostly right, a little up.`]
      ], a: R`\(\langle2xy,x^2\rangle\); \(\langle4,1\rangle\) at \((1,2)\).` },
    { t: "Exam shape: perpendicular to a family of curves",
      q: R`Find a vector field perpendicular to every parabola \(y=x^2+c\).`,
      steps: [
        ["Write the curves as level curves.", R`\(y-x^2=-c\), so they are level curves of \(f=x^2-y\) (any sign works).`],
        ["Gradient.", R`\(\nabla f=\langle2x,-1\rangle\).`],
        [R`Check at \((1,1+c)\).`, R`The parabola's tangent there is \(\langle1,2\rangle\). \(\langle2,-1\rangle\cdot\langle1,2\rangle=0\). ✓`]
      ], a: R`\(\langle2x,-1\rangle\).` }
  ],
  traps: [
    R`The gradient is perpendicular to level curves, not tangent to them.`,
    R`Plug the point into the field, not into \(f\).`,
    R`Read arrow directions carefully when matching pictures: check signs at a couple of points on the axes.`
  ]
},

li: {
  words: [
    [R`Line integral`, R`Adds something up along a curve \(C\).`],
    [R`\(ds\)`, R`A tiny piece of length along the curve: \(|\mathbf r'(t)|\,dt\) (speed × time).`],
    [R`Work \(\int_C\mathbf F\cdot d\mathbf r\)`, R`How much the field pushes you along the path: \(\int\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt\).`],
    [R`Parametrization`, R`A formula \(\mathbf r(t)\) that traces the curve. Segment from A to B: \(A+t(B-A)\), \(0\le t\le1\).`]
  ],
  method: [
    R`Parametrize the curve: \(\mathbf r(t)\), with a \(t\) range.`,
    R`Scalar (\(ds\)): replace \(x,y\) with \(\mathbf r(t)\), multiply by the speed \(|\mathbf r'|\), integrate.`,
    R`Work (\(d\mathbf r\)): replace \(x,y\) in \(\mathbf F\), dot with \(\mathbf r'(t)\), integrate. No speed.`,
    R`Check the direction: reversing the path flips the sign of work, but not of a \(ds\) integral.`
  ],
  ex: [
    { t: "A scalar line integral on a circle",
      q: R`\(\int_Cxy\,ds\), \(C\) = the quarter circle of radius 2 in the first quadrant.`,
      steps: [
        ["Parametrize.", R`\(\mathbf r=\langle2\cos t,2\sin t\rangle\), \(0\le t\le\frac\pi2\).`],
        ["Speed.", R`\(|\langle-2\sin t,2\cos t\rangle|=2\).`],
        ["Substitute.", R`\(xy=4\cos t\sin t\). Times the speed: \(8\cos t\sin t\).`],
        ["Integrate.", R`\(\int_0^{\pi/2}8\cos t\sin t\,dt=8\cdot\tfrac12=4\).`]
      ], a: R`4.` },
    { t: "Exam shape: work along a segment",
      q: R`Work done by \(\mathbf F=\langle y,x^2\rangle\) along the segment from \((0,0)\) to \((1,2)\).`,
      steps: [
        ["Parametrize.", R`\(\mathbf r=\langle t,2t\rangle\), \(0\le t\le1\); \(\mathbf r'=\langle1,2\rangle\).`],
        ["Field on the path.", R`\(\mathbf F=\langle2t,t^2\rangle\).`],
        ["Dot.", R`\(2t\cdot1+t^2\cdot2=2t+2t^2\).`],
        ["Integrate.", R`\(\Big[t^2+\tfrac23t^3\Big]_0^1=\tfrac53\).`]
      ], a: R`\(\tfrac53\).` }
  ],
  traps: [
    R`\(ds\) integrals need the speed; \(d\mathbf r\) integrals don't (the dot with \(\mathbf r'\) already accounts for it).`,
    R`Every \(x\) and \(y\) must be replaced before integrating in \(t\).`,
    R`"Counterclockwise" decides the direction of \(t\). Going the other way flips the sign of work.`
  ]
},

cons: {
  words: [
    [R`Conservative field`, R`A field that is a gradient, \(\mathbf F=\nabla\varphi\).`],
    [R`Potential \(\varphi\)`, R`The function whose gradient is \(\mathbf F\).`],
    [R`Path independence`, R`For conservative fields, work = \(\varphi(\text{end})-\varphi(\text{start})\), whatever the path.`],
    [R`The test`, R`2D: \(P_y=Q_x\). 3D: curl \(\mathbf F=\mathbf 0\).`]
  ],
  method: [
    R`Test: 2D \(P_y=Q_x\); 3D check all three pairs (\(P_y=Q_x\), \(P_z=R_x\), \(Q_z=R_y\)).`,
    R`Integrate \(P\) with respect to \(x\), adding \(g(y)\) (or \(g(y,z)\)) instead of \(+C\).`,
    R`Differentiate that by \(y\), match it to \(Q\), and solve for \(g\). Repeat for \(z\) in 3D.`,
    R`Work = \(\varphi(\text{end})-\varphi(\text{start})\).`
  ],
  ex: [
    { t: "Find a potential, then use it",
      q: R`\(\mathbf F=\langle y\cos x,\ \sin x+2y\rangle\). Find the work from \((0,0)\) to \((\frac\pi2,1)\).`,
      steps: [
        ["Test.", R`\(P_y=\cos x\), \(Q_x=\cos x\). Equal, so conservative.`],
        [R`Integrate \(P\) in \(x\).`, R`\(\varphi=y\sin x+g(y)\).`],
        [R`Match \(Q\).`, R`\(\varphi_y=\sin x+g'(y)=\sin x+2y\Rightarrow g'=2y\Rightarrow g=y^2\).`],
        ["Potential.", R`\(\varphi=y\sin x+y^2\).`],
        ["End minus start.", R`\(\varphi(\tfrac\pi2,1)-\varphi(0,0)=(1+1)-0=2\).`]
      ], a: R`2.` },
    { t: "Exam shape: a 3D field",
      q: R`\(\mathbf F=\langle2xz,\ z^2,\ x^2+2yz\rangle\). Find the work from \((0,0,0)\) to \((1,2,3)\) along any path.`,
      steps: [
        ["Test.", R`\(P_y=0=Q_x\); \(P_z=2x=R_x\); \(Q_z=2z=R_y\). Conservative.`],
        [R`Integrate \(P\) in \(x\).`, R`\(\varphi=x^2z+g(y,z)\).`],
        [R`Match \(Q\).`, R`\(\varphi_y=g_y=z^2\Rightarrow g=yz^2+h(z)\).`],
        [R`Match \(R\).`, R`\(\varphi_z=x^2+2yz+h'(z)=x^2+2yz\Rightarrow h=0\). So \(\varphi=x^2z+yz^2\).`],
        ["End minus start.", R`\(\varphi(1,2,3)=3+18=21\); start is 0.`]
      ], a: R`21.` }
  ],
  traps: [
    R`Use \(+g(y)\), not \(+C\), after integrating in \(x\). The "constant" may depend on the other variables.`,
    R`In 3D, all three pairs must match. Checking one isn't enough.`,
    R`Around a closed loop, a conservative field does 0 work.`
  ]
},

grn: {
  words: [
    [R`Green's theorem`, R`\(\oint_C P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA\). A line integral around a closed curve equals a double integral over the inside.`],
    [R`Positively oriented`, R`Counterclockwise, with the region on your left.`],
    [R`Area formula`, R`\(A=\tfrac12\oint_C x\,dy-y\,dx\).`]
  ],
  method: [
    R`Check: the curve is closed and counterclockwise (if clockwise, flip the sign at the end).`,
    R`Read \(P\) (with \(dx\)) and \(Q\) (with \(dy\)).`,
    R`Compute \(Q_x-P_y\).`,
    R`Integrate it over the region inside. If it's a constant, it's that constant times the area.`
  ],
  ex: [
    { t: "A square",
      q: R`\(\oint_Cy^2\,dx+3xy\,dy\), \(C\) = the unit square \([0,1]\times[0,1]\), counterclockwise.`,
      steps: [
        ["Read.", R`\(P=y^2\), \(Q=3xy\).`],
        ["Integrand.", R`\(Q_x-P_y=3y-2y=y\).`],
        ["Double integral.", R`\(\int_0^1\!\int_0^1y\,dy\,dx=\tfrac12\).`]
      ], a: R`\(\tfrac12\).` },
    { t: "Exam shape: area with a line integral",
      q: R`Use \(A=\tfrac12\oint x\,dy-y\,dx\) to find the area of the ellipse \(x=3\cos t\), \(y=2\sin t\).`,
      steps: [
        ["Derivatives.", R`\(dx=-3\sin t\,dt\), \(dy=2\cos t\,dt\).`],
        ["Substitute.", R`\(x\,dy-y\,dx=6\cos^2t\,dt+6\sin^2t\,dt=6\,dt\).`],
        ["Integrate.", R`\(\tfrac12\int_0^{2\pi}6\,dt=6\pi\).`],
        ["Check.", R`An ellipse's area is \(\pi ab=\pi\cdot3\cdot2=6\pi\). ✓`]
      ], a: R`\(6\pi\).` }
  ],
  traps: [
    R`It's \(Q_x-P_y\), in that order.`,
    R`Clockwise curves give the negative.`,
    R`Green's theorem needs a closed curve. For an open path, close it or compute directly.`
  ]
},

dc: {
  words: [
    [R`Divergence \(\nabla\cdot\mathbf F\)`, R`\(P_x+Q_y+R_z\): a <b>number</b> at each point. Positive means the field spreads out there (a source).`],
    [R`Curl \(\nabla\times\mathbf F\)`, R`A <b>vector</b> measuring the field's spin. Zero curl (on all of space) means conservative.`],
    [R`Formula`, R`\(\text{curl}\,\mathbf F=\langle R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\rangle\).`]
  ],
  method: [
    R`Name the parts: \(P\), \(Q\), \(R\).`,
    R`Divergence: \(P_x+Q_y+R_z\).`,
    R`Curl: the three differences above. Each one leaves out one variable's own component.`,
    R`Facts: div(curl \(\mathbf F\)) = 0; curl(\(\nabla f\)) = \(\mathbf 0\).`
  ],
  ex: [
    { t: "Both, for one field",
      q: R`\(\mathbf F=\langle xy,\ yz,\ zx\rangle\). Find div and curl.`,
      steps: [
        ["Divergence.", R`\(P_x=y\), \(Q_y=z\), \(R_z=x\): \(x+y+z\).`],
        [R`Curl, first part \(R_y-Q_z\).`, R`\(0-y=-y\).`],
        [R`Second part \(P_z-R_x\).`, R`\(0-z=-z\).`],
        [R`Third part \(Q_x-P_y\).`, R`\(0-x=-x\).`]
      ], a: R`div \(=x+y+z\); curl \(=\langle-y,-z,-x\rangle\).` },
    { t: "Exam shape: is it conservative?",
      q: R`Is \(\mathbf F=\langle yz,\ xz,\ xy\rangle\) conservative? Find its divergence.`,
      steps: [
        ["Curl.", R`\(\langle x-x,\ y-y,\ z-z\rangle=\mathbf 0\).`],
        ["Conclusion.", R`Zero curl everywhere, so yes, conservative. A potential is \(\varphi=xyz\) (check: \(\nabla(xyz)=\langle yz,xz,xy\rangle\)).`],
        ["Divergence.", R`\(\frac{\partial}{\partial x}(yz)+\frac{\partial}{\partial y}(xz)+\frac{\partial}{\partial z}(xy)=0\).`]
      ], a: R`Yes, \(\varphi=xyz\); div \(=0\).` }
  ],
  traps: [
    R`Divergence is a number; curl is a vector.`,
    R`The middle curl component is \(P_z-R_x\) (not \(R_x-P_z\)).`,
    R`Differentiate each component only by its own matching variable for divergence (\(P\) by \(x\), etc.).`
  ]
},

ps: {
  words: [
    [R`Parametric surface \(\mathbf r(u,v)\)`, R`A surface traced by two parameters, like latitude and longitude on a globe.`],
    [R`\(\mathbf r_u\), \(\mathbf r_v\)`, R`Partial derivatives: two tangent directions on the surface.`],
    [R`Normal \(\mathbf r_u\times\mathbf r_v\)`, R`Perpendicular to the surface. Its length is the area-stretch factor.`],
    [R`Surface area`, R`\(\iint_D|\mathbf r_u\times\mathbf r_v|\,dA\).`]
  ],
  method: [
    R`Parametrize. A graph \(z=g(x,y)\) is \(\langle x,y,g(x,y)\rangle\).`,
    R`Find \(\mathbf r_u\) and \(\mathbf r_v\); cross them.`,
    R`Take the length.`,
    R`Integrate over the parameter region. For a graph, \(|\mathbf r_x\times\mathbf r_y|=\sqrt{1+g_x^2+g_y^2}\).`
  ],
  ex: [
    { t: "A tilted triangle",
      q: R`Find the area of the part of the plane \(z=1-x-y\) in the first octant.`,
      steps: [
        ["Parametrize.", R`\(\mathbf r=\langle u,v,1-u-v\rangle\), over the triangle \(u,v\ge0\), \(u+v\le1\).`],
        ["Tangents.", R`\(\mathbf r_u=\langle1,0,-1\rangle\), \(\mathbf r_v=\langle0,1,-1\rangle\).`],
        ["Cross.", R`\(\langle0\cdot(-1)-(-1)\cdot1,\ (-1)\cdot0-1\cdot(-1),\ 1\cdot1-0\rangle=\langle1,1,1\rangle\), length \(\sqrt3\).`],
        ["Integrate.", R`\(\sqrt3\times\) the triangle's area \(\tfrac12\).`]
      ], a: R`\(\tfrac{\sqrt3}2\).` },
    { t: "Exam shape: area of a paraboloid",
      q: R`Find the area of \(z=x^2+y^2\) below \(z=4\).`,
      steps: [
        ["Stretch factor.", R`\(g_x=2x\), \(g_y=2y\): \(\sqrt{1+4x^2+4y^2}=\sqrt{1+4r^2}\).`],
        ["Region.", R`Below \(z=4\) means \(r\le2\). Use polar.`],
        ["Set up.", R`\(\int_0^{2\pi}\!\int_0^2\sqrt{1+4r^2}\,r\,dr\,d\theta\).`],
        [R`Substitute \(u=1+4r^2\), \(du=8r\,dr\).`, R`\(\int_1^{17}\sqrt u\,\tfrac{du}8=\tfrac1{12}(17^{3/2}-1)\).`],
        [R`Times \(2\pi\).`, R`\(\tfrac\pi6(17\sqrt{17}-1)\approx36.2\).`]
      ], a: R`\(\tfrac\pi6\left(17\sqrt{17}-1\right)\).` }
  ],
  traps: [
    R`Area uses the <b>length</b> of the cross product, not the vector.`,
    R`Polar inside a surface integral still needs the extra \(r\).`,
    R`Recognize common parametrizations (cylinder, sphere) rather than re-deriving them.`
  ]
},

si: {
  words: [
    [R`Surface integral \(\iint_Sf\,dS\)`, R`Adds \(f\) over a curved surface. \(dS=|\mathbf r_u\times\mathbf r_v|\,dA\).`],
    [R`Flux \(\iint_S\mathbf F\cdot d\mathbf S\)`, R`How much of the field flows through the surface: \(\iint\mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,dA\).`],
    [R`Orientation`, R`Which side the normal points to (up, or outward). Flipping it flips the sign of flux.`]
  ],
  method: [
    R`Parametrize and find \(\mathbf n=\mathbf r_u\times\mathbf r_v\).`,
    R`Scalar: multiply \(f\) on the surface by \(|\mathbf n|\), integrate over the parameters.`,
    R`Flux: check \(\mathbf n\) points the asked way (for "upward", the z-part must be positive). Dot \(\mathbf F\) on the surface with \(\mathbf n\), integrate.`,
    R`Graph \(z=g(x,y)\), upward: \(\mathbf n=\langle-g_x,-g_y,1\rangle\).`
  ],
  ex: [
    { t: "A scalar surface integral",
      q: R`\(\iint_S(x+y+z)\,dS\), \(S\) = the part of \(x+y+z=1\) in the first octant.`,
      steps: [
        ["On the surface.", R`\(x+y+z=1\) everywhere on \(S\), so the integrand is 1.`],
        [R`\(dS\).`, R`From the parametric-surfaces lesson: \(|\mathbf n|=\sqrt3\).`],
        ["Integrate.", R`\(\sqrt3\times\tfrac12=\tfrac{\sqrt3}2\).`]
      ], a: R`\(\tfrac{\sqrt3}2\).` },
    { t: "Exam shape: flux through a plane",
      q: R`Flux of \(\mathbf F=\langle x,y,z\rangle\) upward through the same triangle.`,
      steps: [
        ["Normal.", R`\(g=1-x-y\): \(\langle-g_x,-g_y,1\rangle=\langle1,1,1\rangle\). Its z-part is positive, so it's upward. ✓`],
        [R`\(\mathbf F\) on the surface.`, R`\(\langle x,y,1-x-y\rangle\).`],
        ["Dot.", R`\(x+y+1-x-y=1\).`],
        ["Integrate over the shadow triangle.", R`\(1\times\tfrac12=\tfrac12\).`]
      ], a: R`\(\tfrac12\).` }
  ],
  traps: [
    R`Flux uses the normal vector itself; scalar integrals use its length. Don't mix them.`,
    R`Check orientation before you integrate. A wrong-way normal gives the right number with the wrong sign.`,
    R`Substitute the surface equation into the integrand. Often things cancel nicely.`
  ]
},

stk: {
  words: [
    [R`Stokes' theorem`, R`\(\oint_C\mathbf F\cdot d\mathbf r=\iint_S\text{curl}\,\mathbf F\cdot d\mathbf S\). The circulation around the edge equals the flux of the curl through the surface.`],
    [R`Boundary curve \(C\)`, R`The edge of the surface.`],
    [R`Orientation rule`, R`Walk along \(C\) with your head along the normal; the surface should be on your left. Upward normal ↔ counterclockwise seen from above.`]
  ],
  method: [
    R`Find the edge of the surface and its direction.`,
    R`Choose the easier side: the line integral around the edge, or the flux of the curl.`,
    R`Any surface with the same edge gives the same answer. You may swap a dome for the flat disk.`,
    R`Compute that integral.`
  ],
  ex: [
    { t: "A constant curl",
      q: R`\(\mathbf F=\langle-y,x,0\rangle\), \(S\) = the disk of radius 3 in the plane \(z=0\), upward. Find \(\oint_C\mathbf F\cdot d\mathbf r\).`,
      steps: [
        ["Curl.", R`\(\langle0,0,1-(-1)\rangle=\langle0,0,2\rangle\).`],
        ["Flux of the curl.", R`Upward normal \(\langle0,0,1\rangle\); dot is 2; times the area \(9\pi\).`],
        ["Answer.", R`\(18\pi\).`]
      ], a: R`\(18\pi\).` },
    { t: "Exam shape: swap a dome for its rim",
      q: R`\(\mathbf F=\langle z,x,y\rangle\), \(S\) = the paraboloid \(z=4-x^2-y^2\) above \(z=0\), upward. Find \(\iint_S\text{curl}\,\mathbf F\cdot d\mathbf S\).`,
      steps: [
        ["Edge.", R`At \(z=0\): \(x^2+y^2=4\), counterclockwise (upward normal).`],
        ["Parametrize the edge.", R`\(\mathbf r=\langle2\cos t,2\sin t,0\rangle\), \(\mathbf r'=\langle-2\sin t,2\cos t,0\rangle\).`],
        [R`\(\mathbf F\) on the edge.`, R`\(\langle0,\ 2\cos t,\ 2\sin t\rangle\).`],
        ["Dot and integrate.", R`\(4\cos^2t\); \(\int_0^{2\pi}4\cos^2t\,dt=4\pi\).`],
        ["Check with the flat disk.", R`curl \(\mathbf F=\langle1,1,1\rangle\); upward through the disk: \(1\times\) area \(4\pi\). ✓`]
      ], a: R`\(4\pi\).` }
  ],
  traps: [
    R`Getting the edge's direction backwards flips the sign.`,
    R`The swapped surface must have the same edge and the same orientation.`,
    R`Stokes needs the curl. Integrating \(\mathbf F\) itself over the surface is a different (wrong) quantity.`
  ]
},

dvt: {
  words: [
    [R`Divergence theorem`, R`\(\iint_S\mathbf F\cdot d\mathbf S=\iiint_E\text{div}\,\mathbf F\,dV\). Outward flux through a closed surface = the total divergence inside.`],
    [R`Closed surface`, R`One with no edge that encloses a solid (sphere, cube, cylinder with its caps).`],
    [R`Outward`, R`The required orientation: normals point away from the inside.`]
  ],
  method: [
    R`Check the surface is closed and the orientation is outward.`,
    R`Compute div \(\mathbf F\).`,
    R`Integrate it over the solid inside, in whatever coordinates fit (box, cylindrical, spherical).`,
    R`Constant divergence → constant × volume.`
  ],
  ex: [
    { t: "Constant divergence",
      q: R`Outward flux of \(\mathbf F=\langle x,y,z\rangle\) through the sphere of radius 2.`,
      steps: [
        ["Divergence.", R`\(1+1+1=3\).`],
        ["Volume of the ball.", R`\(\tfrac43\pi(2)^3=\tfrac{32\pi}3\).`],
        ["Multiply.", R`\(3\cdot\tfrac{32\pi}3=32\pi\).`]
      ], a: R`\(32\pi\).` },
    { t: "Exam shape: six faces at once",
      q: R`Outward flux of \(\mathbf F=\langle x^2,y^2,z^2\rangle\) through the surface of the unit cube \([0,1]^3\).`,
      steps: [
        ["Why the theorem.", R`Directly you'd need six face integrals. The theorem needs one triple integral.`],
        ["Divergence.", R`\(2x+2y+2z\).`],
        ["Integrate one term.", R`\(\iiint2x\,dV=\int_0^12x\,dx\cdot1\cdot1=1\).`],
        ["By symmetry, each term is 1.", R`Total \(1+1+1=3\).`]
      ], a: R`3.` }
  ],
  traps: [
    R`Only for closed surfaces. An open surface (like a hemisphere without its base) needs the missing piece added and subtracted.`,
    R`The theorem gives the outward flux. For inward, change the sign.`,
    R`Use the volume element of your coordinates (\(r\) or \(\rho^2\sin\phi\)) in the triple integral.`
  ]
}

}; })();

/* Figures for the worked examples (drawn by figSVG in ../teach.js). Key "topic.exampleIndex". */
(() => { const T = window.TEACH, { sqrt, cos, sin, PI, hypot } = Math;
const ring = (r, z, c, a = 0, b = 2 * PI) => ({ p: t => [r * cos(t), r * sin(t), z], a, b, c });
const tri3 = [[1, 0, 0], [0, 2, 0], [0, 0, 3]], plane3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const parab = [1, 2, 3, 4].map(z => ring(sqrt(z), z, z === 4 ? "ink" : "mut")).concat([
  { p: t => [t, 0, t * t], a: -2, b: 2, c: "ink" }, { p: t => [0, t, t * t], a: -2, b: 2, c: "ink" }]);
const unit = (f, s = 1) => (x, y) => { const [u, v] = f(x, y), l = hypot(u, v) || 1; return [u / l * s, v / l * s]; };
const F = {
"vec.1": { d3: { ax: 3.4, polys: [{ pts: tri3 }], pts: [[1, 0, 0, "P(1,0,0)", -70, 14], [0, 2, 0, "Q(0,2,0)", 4, 14], [0, 0, 3, "R(0,0,3)"]] }, cap: "The triangle PQR. Its area is half the length of PQ × PR." },
"lp.1": { d3: { ax: 3.4, polys: [{ pts: tri3 }], segs: [{ pts: [[0, 0, 0], [1.1, 1.1, 1.1]], c: "hi", arr: 1 }], pts: [[6 / 11, 6 / 11, 6 / 11, "hits at t = 6/11"], [1, 0, 0, "P"], [0, 2, 0, "Q"], [0, 0, 3, "R"]] },
  cap: "The line ⟨t, t, t⟩ (gold) leaves the origin and pierces the plane through P, Q, R." },
"quad.0": { d3: { ax: 2.6, curves: [...[1.5, 2.2].flatMap(k => [ring(sqrt(k * k - 1), k, "mut"), ring(sqrt(k * k - 1), -k, "mut")]),
  ...[1, -1].flatMap(s => [{ p: z => [sqrt(z * z - 1), 0, s * z], a: 1, b: 2.2 }, { p: z => [-sqrt(z * z - 1), 0, s * z], a: 1, b: 2.2 }, { p: z => [0, sqrt(z * z - 1), s * z], a: 1, b: 2.2 }, { p: z => [0, -sqrt(z * z - 1), s * z], a: 1, b: 2.2 }])],
  pts: [[0, 0, 1, "(0,0,1)"], [0, 0, -1, "(0,0,−1)"]] }, cap: "Two separate bowls. Nothing lies between z = −1 and z = 1." },
"vfn.0": { d3: { ax: 1.6, curves: [{ p: t => [cos(t), sin(t), t / 8], a: 0, b: 4 * PI, c: "hi", arr: 1 }] }, cap: "The helix climbs at a steady rate while circling (height squashed to fit)." },
"vfn.1": { x: [0, 0.7], y: [0, 0.55], eq: false, W: 260, H: 140, ax: ["x", "z"], tx: [[0.3, "0.3"], [0.6, "0.6"]], ty: [[0.45, "0.45"]],
  curves: [{ p: t => [t, 3 * t - 5 * t * t], a: 0, b: 0.6, c: "hi", arr: 1 }], pts: [[0, 0, "start"], [0.6, 0, "lands, t = 3/5", -40, -12]], cap: "Side view: height z against the x-coordinate." },
"arc.1": { x: [-1.4, 1.4], y: [-0.3, 1.8], W: 240, curves: [{ f: x => x * x, a: -1.3, b: 1.3, c: "hi" }, { p: t => [0.5 * cos(t), 0.5 + 0.5 * sin(t)], a: 0, b: 2 * PI, c: "good", d: 1 }],
  pts: [[0, 0, "κ = 2", 8, 14]], cap: "At the bottom the parabola bends like a circle of radius 1/κ = ½ (dashed)." },
"lvl.0": { x: [-3.6, 3.6], y: [-1, 3.6], W: 250, shade: [{ lo: () => 0, hi: x => sqrt(Math.max(0, 9 - x * x)), a: -3, b: 3 }],
  curves: [{ p: t => [3 * cos(t), 3 * sin(t)], a: 0, b: PI, c: "ink" }, { f: () => 0, a: -3, b: 3, c: "bad", d: 1 }], text: [[0, 1.4, "domain"], [0, -0.55, "y = 0 left out"]],
  cap: "Solid edge: included (≥ 0). Dashed edge: left out (ln needs y > 0)." },
"lvl.1": { x: [-2.4, 2.4], y: [-2.5, 4], W: 230, curves: [-2, -1, 0, 1, 2].map(k => ({ f: x => x * x + k, a: -2.4, b: 2.4, c: k ? "mut" : "hi" })),
  text: [[1.25, 3.2, "k = 2", "start"], [0.45, -0.35, "k = 0", "start"], [0.3, -2.25, "k = −2", "start"]], cap: "Level curves y = x² + k: the same parabola slid up and down." },
"lim.1": { x: [-1.2, 1.2], y: [-1.2, 1.2], W: 210, curves: [{ f: () => 0, a: -1.1, b: 1.1, c: "good" }, { f: x => x, a: -1.1, b: 1.1, c: "hi" }],
  text: [[0.55, -0.18, "y = 0 gives 0"], [0.15, 0.95, "y = x gives ½", "end"]], cap: "Two roads into the origin, two different values: the limit does not exist." },
"grad.0": { x: [-0.3, 2.6], y: [-0.3, 3.6], W: 210, pts: [[1, 2, "(1, 2)", -44, 4]],
  vecs: [[1, 2, 0.4, 1.3, "∇f"], [1, 2, 0.57, 0.57, "u"], [1, 2, 0.78, -0.24, "no change"]], cap: "The gradient points uphill; walking perpendicular to it keeps f constant." },
"ext.1": { x: [-0.6, 3.6], y: [-0.6, 3.6], W: 230, shade: [{ poly: [[0, 0], [3, 0], [3, 3], [0, 3]] }],
  pts: [[1, 2, "−5 (min)"], [3, 0, "3 (max)", -12, 16], [0, 0, "0", -12, 16], [0, 3, "−3", -18, -6], [3, 3, "0"], [1, 0, "−1", -4, 16], [1, 3, "−4"], [0, 2, "−4", -20, 4], [3, 2, "−1"]],
  cap: "Every candidate with its value: the critical point inside, the best point on each edge, and the corners." },
"lag.0": { x: [-3.6, 3.6], y: [-3.6, 3.6], W: 240, curves: [{ p: t => [sqrt(8) * cos(t), sqrt(8) * sin(t)], a: 0, b: 2 * PI, c: "ink" },
  ...[[4, "hi"], [-4, "mut"]].flatMap(([k, c]) => [{ f: x => k / x, a: 1.12, b: 3.6, c, d: k < 0 }, { f: x => k / x, a: -3.6, b: -1.12, c, d: k < 0 }])],
  pts: [[2, 2, "max 4"], [-2, -2, ""], [2, -2, "min −4"], [-2, 2, ""]], cap: "The level curves xy = 4 (gold) and xy = −4 (dashed) just touch the circle at the answers." },
"dbl.1": { x: [-0.2, 1.3], y: [-0.2, 1.3], W: 220, shade: [{ lo: x => x * x, hi: x => x, a: 0, b: 1 }],
  curves: [{ f: x => x, a: 0, b: 1.2, c: "ink" }, { f: x => x * x, a: 0, b: 1.12, c: "ink" }, { p: t => [0.5, t], a: 0.25, b: 0.5, c: "good", arr: 1 }],
  text: [[1.05, 1.25, "y = x"], [1.25, 1.0, "y = x²"]], cap: "For each x, y runs from x² (bottom) up to x (top)." },
"ord.0": { x: [-0.3, 4.6], y: [-0.3, 2.6], W: 260, shade: [{ lo: x => sqrt(x), hi: () => 2, a: 0, b: 4 }],
  curves: [{ f: x => sqrt(x), a: 0, b: 4.4, c: "ink" }, { f: () => 2, a: 0, b: 4, c: "ink" }, { p: t => [t, 1.2], a: 0, b: 1.44, c: "good", arr: 1 }],
  text: [[3.4, 1.55, "y = √x  (x = y²)"], [0.75, 1.42, "x: 0 → y²"]], cap: "Slice sideways: at height y, x runs from 0 to y²." },
"ord.1": { x: [-0.2, 1.3], y: [-0.2, 1.3], W: 210, shade: [{ lo: x => x, hi: () => 1, a: 0, b: 1 }],
  curves: [{ f: x => x, a: 0, b: 1.15, c: "ink" }, { p: t => [t, 0.6], a: 0, b: 0.6, c: "good", arr: 1 }], text: [[0.3, 0.7, "x: 0 → y"]], cap: "The triangle above y = x, sliced horizontally." },
"pol.0": { x: [-2.4, 2.4], y: [-2.4, 2.4], W: 210, shade: [{ r1: 1, r2: 2 }], vecs: [[0, 0, 1.6 * cos(.6), 1.6 * sin(.6), "r: 1 → 2"]], cap: "A ring: r from 1 to 2, all the way around." },
"pol.1": { x: [-0.3, 1.3], y: [-0.3, 1.3], W: 200, shade: [{ r2: 1, t1: 0, t2: PI / 2 }], vecs: [[0, 0, cos(.7), sin(.7), "r: 0 → 1"]], text: [[0.35, 0.12, "θ: 0 → π/2"]],
  cap: "The x-y limits describe a quarter disk." },
"tri.1": { d3: { ax: 1.4, polys: [{ pts: [[0, 0, 0], [1, 0, 0], [0, 1, 0]], c: "sh2" }, { pts: plane3 }], segs: [{ pts: [[0.25, 0.25, 0], [0.25, 0.25, 0.5]], c: "good", arr: 1 }] },
  cap: "z runs from the floor up to the plane (green arrow); the shadow on the floor is the triangle x + y ≤ 1." },
"cyl.1": { x: [-2.3, 2.3], y: [-0.4, 4.6], W: 210, ax: ["r", "z"], shade: [{ lo: () => 0, hi: x => 4 - x * x, a: -1, b: 1 }],
  curves: [{ f: x => 4 - x * x, a: -2, b: 2, c: "mut", d: 1 }, { p: t => [1, t], a: 0, b: 4.4, c: "mut", d: 1 }, { p: t => [-1, t], a: 0, b: 4.4, c: "mut", d: 1 }],
  text: [[1.1, 4.3, "cylinder r = 1", "start"], [0, 1.5, "solid"]], cap: "A slice through the z-axis: under z = 4 − r², inside r = 1." },
"sph.1": { x: [-1.3, 1.3], y: [-0.3, 1.3], W: 220, ax: ["", "z"], shade: [{ r2: 1, t1: 0, t2: PI }], vecs: [[0, 0, sin(.6), cos(.6), "ρ"]],
  curves: [{ p: t => [0.3 * sin(t), 0.3 * cos(t)], a: 0, b: .6, c: "good" }], text: [[0.12, 0.42, "φ"]], cap: "A slice of the top half-ball: φ from 0 (straight up) to π/2 (flat)." },
"com.0": { x: [-0.2, 1.3], y: [-0.2, 1.3], W: 200, shade: [{ poly: [[0, 0], [1, 0], [0, 1]] }], pts: [[1 / 3, 1 / 3, "(⅓, ⅓)"]], cap: "The balance point of the triangle." },
"com.1": { x: [-0.3, 2.4], y: [-0.3, 1.3], W: 250, shade: [0, 1, 2, 3].map(i => ({ poly: [[0, i / 4], [2, i / 4], [2, (i + 1) / 4], [0, (i + 1) / 4]], c: i > 1 ? "sh2" : "sh" })),
  pts: [[1, 2 / 3, "(1, ⅔)"]], text: [[1, 1.12, "density ρ = y: heavier toward the top"]], cap: "The centre of mass sits above the middle because the top is heavier." },
"vf.1": { x: [-2, 2], y: [-1.2, 3.2], W: 230, field: { f: unit((x, y) => [2 * x, -1]), step: 0.5, scale: 0.32 },
  curves: [-1, 0, 1].map(c => ({ f: x => x * x + c, a: -2, b: 2, c: "hi" })), cap: "The arrows ⟨2x, −1⟩ cross every parabola y = x² + c at a right angle." },
"li.0": { x: [-0.4, 2.6], y: [-0.4, 2.6], W: 200, curves: [{ p: t => [2 * cos(t), 2 * sin(t)], a: 0, b: PI / 2, c: "hi", arr: 1 }], text: [[1.0, 0.8, "C"]], cap: "The quarter circle of radius 2." },
"li.1": { x: [-0.2, 1.4], y: [-0.2, 2.3], W: 190, field: { f: unit((x, y) => [y, x * x]), step: 0.4, scale: 0.22 }, curves: [{ p: t => [t, 2 * t], a: 0, b: 1, c: "hi", arr: 1 }],
  pts: [[0, 0, ""], [1, 2, "(1, 2)"]], cap: "Grey arrows: the field ⟨y, x²⟩ (directions only). Gold: the path." },
"grn.0": { x: [-0.3, 1.4], y: [-0.3, 1.4], W: 200, shade: [{ poly: [[0, 0], [1, 0], [1, 1], [0, 1]] }],
  curves: [[[0, 0], [1, 0]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[0, 1], [0, 0]]].map(([a, b]) => ({ p: t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], a: 0, b: 0.6, c: "hi", arr: 1 })),
  cap: "Counterclockwise around the square, region on your left." },
"grn.1": { x: [-3.5, 3.5], y: [-2.5, 2.5], W: 250, shade: [{ poly: Array.from({ length: 73 }, (_, i) => [3 * cos(i * PI / 36), 2 * sin(i * PI / 36)]) }],
  curves: [{ p: t => [3 * cos(t), 2 * sin(t)], a: 0, b: 2 * PI, c: "ink" }, { p: t => [3 * cos(t), 2 * sin(t)], a: 0, b: 1, c: "hi", arr: 1 }], text: [[0, 0, "area 6π"]], cap: "x = 3cos t, y = 2sin t, traced counterclockwise." },
"ps.0": { d3: { ax: 1.4, polys: [{ pts: plane3 }], pts: [[1, 0, 0, "(1,0,0)", -50, 14], [0, 1, 0, "(0,1,0)"], [0, 0, 1, "(0,0,1)"]] }, cap: "The piece of z = 1 − x − y in the first octant." },
"ps.1": { d3: { ax: 2.4, curves: parab }, cap: "z = x² + y² up to z = 4, drawn with level rings." },
"si.0": { d3: { ax: 1.4, polys: [{ pts: plane3 }] }, cap: "On this triangle x + y + z = 1, so the integrand is just 1." },
"si.1": { d3: { ax: 1.4, polys: [{ pts: plane3 }], segs: [{ pts: [[1 / 3, 1 / 3, 1 / 3], [0.7, 0.7, 0.7]], c: "hi", arr: 1 }] }, cap: "Gold: the upward normal ⟨1, 1, 1⟩." },
"stk.1": { d3: { ax: 2.4, polys: [{ pts: Array.from({ length: 48 }, (_, i) => [2 * cos(i * PI / 24), 2 * sin(i * PI / 24), 0]), c: "sh2" }], curves: [...parab.slice(0, 4), parab[4], parab[5], ring(2, 0, "hi", 0, 5.5)].map((c, i) => i === 6 ? { ...c, arr: 1 } : c) },
  cap: "The dome and the flat disk (green) share the same rim (gold), so they give the same answer." },
"dvt.1": { d3: { ax: 1.5, segs: [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]],
  [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]]].map(pts => ({ pts })), polys: [{ pts: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] }] },
  cap: "Six faces, one triple integral. (One face shaded.)" }
};
for (const k in F) { const [t, i] = k.split("."); T[t].ex[+i].fig = F[k]; } })();
