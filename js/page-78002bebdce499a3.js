(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [974],
  {
    138: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => f });
      var a = r(5155),
        i = r(2115),
        s = r(4570),
        o = r(951),
        n = r(3457),
        l = r(1169),
        d = r(9408),
        c = r(5664),
        m = r(7013),
        u = r(2619),
        x = r.n(u),
        p = r(9787),
        h = r(9813);
      let g = [
        {
          icon: n.A,
          title: "Wedding Photography",
          description:
            "Capturing the magic of your special day with a perfect blend of candid moments and stunning portraits.",
          price: "From $3,500",
          number: "01"
        },
        {
          icon: l.A,
          title: "Portrait Sessions",
          description:
            "Professional portraits for individuals, families, and creatives. Whether it's a headshot or artistic portrait.",
          price: "From $350",
          number: "02"
        },
        {
          icon: d.A,
          title: "Commercial Work",
          description:
            "High-quality imagery for brands, businesses, and publications. Product photography and advertising campaigns.",
          price: "Custom Quote",
          number: "03"
        },
        {
          icon: c.A,
          title: "Event Coverage",
          description:
            "Professional documentation of corporate events, galas, conferences, and private celebrations.",
          price: "From $800",
          number: "04"
        }
      ];
      function f() {
        let e = (0, i.useRef)(null),
          t = (0, s.W)(e, { once: !0, margin: "-100px" });
        return (0, a.jsx)("section", {
          id: "services",
          ref: e,
          className: "py-32 px-6 bg-background",
          children: (0, a.jsxs)("div", {
            className: "max-w-7xl mx-auto",
            children: [
              (0, a.jsxs)("div", {
                className: "text-center max-w-2xl mx-auto mb-20",
                children: [
                  (0, a.jsx)(o.P.p, {
                    className:
                      "text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4",
                    initial: { opacity: 0, y: 20 },
                    animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.6 },
                    children: "What I Offer"
                  }),
                  (0, a.jsx)("h2", {
                    className: "font-serif text-4xl md:text-5xl mb-6",
                    children: (0, a.jsx)(p.A, {
                      children: "Photography Services"
                    })
                  }),
                  (0, a.jsx)(o.P.p, {
                    className: "text-muted-foreground leading-relaxed",
                    initial: { opacity: 0, y: 20 },
                    animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.6, delay: 0.2 },
                    children:
                      "Every project is unique, and I tailor my approach to meet your specific needs and vision."
                  })
                ]
              }),
              (0, a.jsx)("div", {
                className: "space-y-0",
                children: g.map((e, r) =>
                  (0, a.jsx)(
                    o.P.div,
                    {
                      className: "group border-t border-border last:border-b",
                      initial: { opacity: 0, y: 30 },
                      animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
                      transition: { duration: 0.6, delay: 0.1 * r },
                      children: (0, a.jsxs)(x(), {
                        href: "#contact",
                        className:
                          "flex items-center justify-between py-10 md:py-14 transition-colors hover:bg-secondary/50",
                        "data-cursor-hover": !0,
                        children: [
                          (0, a.jsxs)("div", {
                            className: "flex items-center gap-8 md:gap-16",
                            children: [
                              (0, a.jsx)("span", {
                                className:
                                  "text-muted-foreground/30 font-serif text-2xl md:text-4xl",
                                children: e.number
                              }),
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("h3", {
                                    className:
                                      "font-serif text-2xl md:text-4xl mb-2 group-hover:translate-x-2 transition-transform duration-500",
                                    children: e.title
                                  }),
                                  (0, a.jsx)("p", {
                                    className:
                                      "text-muted-foreground text-sm md:text-base max-w-md hidden md:block",
                                    children: e.description
                                  })
                                ]
                              })
                            ]
                          }),
                          (0, a.jsxs)("div", {
                            className: "flex items-center gap-6 md:gap-12",
                            children: [
                              (0, a.jsx)("span", {
                                className:
                                  "text-sm md:text-base hidden sm:block",
                                children: e.price
                              }),
                              (0, a.jsx)(h.A, {
                                children: (0, a.jsx)("div", {
                                  className:
                                    "w-12 h-12 md:w-16 md:h-16 border border-border rounded-full flex items-center justify-center group-hover:bg-foreground group-hover:border-foreground transition-colors duration-500",
                                  children: (0, a.jsx)(m.A, {
                                    className:
                                      "w-5 h-5 md:w-6 md:h-6 group-hover:text-background transition-colors duration-500 group-hover:rotate-45"
                                  })
                                })
                              })
                            ]
                          })
                        ]
                      })
                    },
                    e.title
                  )
                )
              })
            ]
          })
        });
      }
    },
    1309: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => u });
      var a = r(5155),
        i = r(2115),
        s = r(2619),
        o = r.n(s),
        n = r(5229),
        l = r(9540),
        d = r(951),
        c = r(6497),
        m = r(9813);
      function u() {
        let [e, t] = (0, i.useState)(!1),
          [r, s] = (0, i.useState)(!1);
        (0, i.useEffect)(() => {
          let e = () => s(window.scrollY > 50);
          return (
            window.addEventListener("scroll", e),
            () => window.removeEventListener("scroll", e)
          );
        }, []);
        let u = ["Work", "About", "Services", "Contact"];
        return (0, a.jsxs)(a.Fragment, {
          children: [
            (0, a.jsx)(d.P.header, {
              className: "fixed top-0 left-0 right-0 z-50 mix-blend-difference",
              initial: { y: -100 },
              animate: { y: 0 },
              transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
              children: (0, a.jsx)("div", {
                className: "max-w-7xl mx-auto px-6 py-6",
                children: (0, a.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    (0, a.jsx)(m.A, {
                      children: (0, a.jsx)(o(), {
                        href: "/",
                        className:
                          "font-serif text-xl tracking-wide text-white",
                        children: "Sarah Mitchell"
                      })
                    }),
                    (0, a.jsx)("nav", {
                      className: "hidden md:flex items-center gap-10",
                      children: u.map((e, t) =>
                        (0, a.jsx)(
                          m.A,
                          {
                            children: (0, a.jsxs)(o(), {
                              href: "#".concat(e.toLowerCase()),
                              className:
                                "text-sm tracking-wide text-white/80 hover:text-white transition-colors relative group",
                              children: [
                                e,
                                (0, a.jsx)("span", {
                                  className:
                                    "absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"
                                })
                              ]
                            })
                          },
                          e
                        )
                      )
                    }),
                    (0, a.jsx)(m.A, {
                      className: "md:hidden",
                      children: (0, a.jsx)("button", {
                        className: "p-2 text-white",
                        onClick: () => t(!e),
                        "aria-label": "Toggle menu",
                        children: e
                          ? (0, a.jsx)(n.A, { className: "w-6 h-6" })
                          : (0, a.jsx)(l.A, { className: "w-6 h-6" })
                      })
                    })
                  ]
                })
              })
            }),
            (0, a.jsx)(c.N, {
              children:
                e &&
                (0, a.jsx)(d.P.div, {
                  className:
                    "fixed inset-0 z-40 bg-foreground flex items-center justify-center",
                  initial: { clipPath: "circle(0% at calc(100% - 40px) 40px)" },
                  animate: {
                    clipPath: "circle(150% at calc(100% - 40px) 40px)"
                  },
                  exit: { clipPath: "circle(0% at calc(100% - 40px) 40px)" },
                  transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
                  children: (0, a.jsx)("nav", {
                    className: "flex flex-col items-center gap-8",
                    children: u.map((e, r) =>
                      (0, a.jsx)(
                        d.P.div,
                        {
                          initial: { opacity: 0, y: 40 },
                          animate: { opacity: 1, y: 0 },
                          exit: { opacity: 0, y: 20 },
                          transition: { delay: 0.1 + 0.1 * r, duration: 0.5 },
                          children: (0, a.jsx)(o(), {
                            href: "#".concat(e.toLowerCase()),
                            className:
                              "font-serif text-4xl text-primary-foreground hover:text-primary-foreground/70 transition-colors",
                            onClick: () => t(!1),
                            children: e
                          })
                        },
                        e
                      )
                    )
                  })
                })
            })
          ]
        });
      }
    },
    1673: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => h });
      var a = r(5155),
        i = r(2115),
        s = r(4570),
        o = r(1543),
        n = r(9770),
        l = r(951),
        d = r(5664),
        c = r(2472),
        m = r(3457),
        u = r(9787);
      function x(e) {
        let { src: t, alt: r, className: s = "", speed: d = 0.5 } = e,
          c = (0, i.useRef)(null),
          { scrollYProgress: m } = (0, o.L)({
            target: c,
            offset: ["start end", "end start"]
          }),
          u = (0, n.G)(m, [0, 1], ["-15%", "15%"]),
          x = (0, n.G)(m, [0, 0.5, 1], [1.1, 1, 1.1]);
        return (0, a.jsx)("div", {
          ref: c,
          className: "overflow-hidden ".concat(s),
          children: (0, a.jsx)(l.P.img, {
            src: t,
            alt: r,
            className: "w-full h-[120%] object-cover",
            style: { y: u, scale: x },
            crossOrigin: "anonymous"
          })
        });
      }
      let p = [
        { icon: d.A, value: "500+", label: "Projects" },
        { icon: c.A, value: "25+", label: "Awards" },
        { icon: m.A, value: "300+", label: "Happy Clients" }
      ];
      function h() {
        let e = (0, i.useRef)(null),
          t = (0, s.W)(e, { once: !0, margin: "-100px" }),
          { scrollYProgress: r } = (0, o.L)({
            target: e,
            offset: ["start end", "end start"]
          }),
          d = (0, n.G)(r, [0, 1], ["-10%", "10%"]);
        return (0, a.jsxs)("section", {
          id: "about",
          ref: e,
          className: "py-32 px-6 bg-secondary overflow-hidden",
          children: [
            (0, a.jsx)("div", {
              className: "max-w-7xl mx-auto",
              children: (0, a.jsxs)("div", {
                className: "grid lg:grid-cols-2 gap-20 items-center",
                children: [
                  (0, a.jsxs)(l.P.div, {
                    className: "relative",
                    initial: { opacity: 0, x: -50 },
                    animate: t ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 },
                    transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
                    children: [
                      (0, a.jsx)("div", {
                        className: "aspect-[4/5] overflow-hidden",
                        children: (0, a.jsx)(x, {
                          src: "https://images.unsplash.com/photo-1542992933-ce75d0187ec1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                          alt: "Sarah Mitchell - Photographer",
                          className: "w-full h-full"
                        })
                      }),
                      (0, a.jsxs)(l.P.div, {
                        className:
                          "absolute -bottom-8 -right-8 bg-background p-8 hidden md:block",
                        initial: { opacity: 0, scale: 0.8 },
                        animate: t
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.8 },
                        transition: { duration: 0.6, delay: 0.4 },
                        children: [
                          (0, a.jsx)("p", {
                            className: "font-serif text-5xl",
                            children: "10+"
                          }),
                          (0, a.jsx)("p", {
                            className:
                              "text-muted-foreground text-sm tracking-wide",
                            children: "Years Experience"
                          })
                        ]
                      })
                    ]
                  }),
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)(l.P.p, {
                        className:
                          "text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4",
                        initial: { opacity: 0, y: 20 },
                        animate: t
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 20 },
                        transition: { duration: 0.6 },
                        children: "About Me"
                      }),
                      (0, a.jsx)("h2", {
                        className: "font-serif text-4xl md:text-5xl mb-8",
                        children: (0, a.jsx)(u.A, {
                          children: "Hello, I'm Sarah Mitchell"
                        })
                      }),
                      (0, a.jsxs)(l.P.div, {
                        className:
                          "space-y-5 text-muted-foreground leading-relaxed mb-12",
                        initial: { opacity: 0, y: 30 },
                        animate: t
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 30 },
                        transition: { duration: 0.8, delay: 0.3 },
                        children: [
                          (0, a.jsx)("p", {
                            children:
                              "I'm a professional photographer based in New York City with over a decade of experience capturing life's most precious moments. My passion for photography started when I received my first camera at age 12, and it has only grown stronger since."
                          }),
                          (0, a.jsx)("p", {
                            children:
                              "I believe that every photograph tells a story. Whether it's the joy of a wedding day, the personality behind a corporate portrait, or the artistry of a commercial campaign, I approach each project with creativity, professionalism, and genuine care for my clients."
                          })
                        ]
                      }),
                      (0, a.jsx)("div", {
                        className: "grid grid-cols-3 gap-6",
                        children: p.map((e, r) =>
                          (0, a.jsxs)(
                            l.P.div,
                            {
                              className:
                                "flex flex-col items-center text-center p-6 bg-background group",
                              initial: { opacity: 0, y: 30 },
                              animate: t
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 30 },
                              transition: {
                                duration: 0.6,
                                delay: 0.4 + 0.1 * r
                              },
                              whileHover: { y: -5 },
                              children: [
                                (0, a.jsx)(e.icon, {
                                  className:
                                    "w-6 h-6 mb-3 text-muted-foreground group-hover:text-foreground transition-colors"
                                }),
                                (0, a.jsx)(l.P.p, {
                                  className: "font-serif text-3xl",
                                  initial: { opacity: 0 },
                                  animate: t ? { opacity: 1 } : { opacity: 0 },
                                  transition: {
                                    duration: 0.6,
                                    delay: 0.6 + 0.1 * r
                                  },
                                  children: e.value
                                }),
                                (0, a.jsx)("p", {
                                  className:
                                    "text-xs text-muted-foreground tracking-wide",
                                  children: e.label
                                })
                              ]
                            },
                            e.label
                          )
                        )
                      })
                    ]
                  })
                ]
              })
            }),
            (0, a.jsx)(l.P.div, {
              className: "mt-32 overflow-hidden",
              style: { x: d },
              children: (0, a.jsx)("div", {
                className: "flex whitespace-nowrap",
                children: [void 0, void 0, void 0, void 0].map((e, t) =>
                  (0, a.jsx)(
                    "span",
                    {
                      className:
                        "font-serif text-[8rem] md:text-[12rem] text-border mx-8",
                      children: "Photography"
                    },
                    t
                  )
                )
              })
            })
          ]
        });
      }
    },
    2882: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => u });
      var a = r(5155),
        i = r(2115),
        s = r(2619),
        o = r.n(s),
        n = r(1543),
        l = r(9770),
        d = r(951),
        c = r(9787),
        m = r(9813);
      function u() {
        let e = (0, i.useRef)(null),
          { scrollYProgress: t } = (0, n.L)({
            target: e,
            offset: ["start start", "end start"]
          }),
          r = (0, l.G)(t, [0, 1], [0, 300]),
          s = (0, l.G)(t, [0, 0.5], [1, 0]),
          u = (0, l.G)(t, [0, 1], [1, 1.2]);
        return (0, a.jsxs)("section", {
          ref: e,
          className:
            "relative min-h-screen flex items-center justify-center overflow-hidden",
          children: [
            (0, a.jsxs)(d.P.div, {
              className: "absolute inset-0 z-0",
              style: { scale: u },
              children: [
                (0, a.jsx)("img", {
                  src: "https://images.unsplash.com/photo-1542992933-ce75d0187ec1?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  alt: "Photography studio",
                  className: "w-full h-full object-cover"
                }),
                (0, a.jsx)("div", {
                  className: "absolute inset-0 bg-foreground/50"
                })
              ]
            }),
            (0, a.jsxs)(d.P.div, {
              className: "relative z-10 text-center px-6 max-w-5xl",
              style: { y: r, opacity: s },
              children: [
                (0, a.jsx)(d.P.p, {
                  className:
                    "text-primary-foreground/70 text-sm tracking-[0.4em] uppercase mb-6",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 0.2 },
                  children: "Professional Photography"
                }),
                (0, a.jsxs)("h1", {
                  className:
                    "font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-8 leading-[1.1]",
                  children: [
                    (0, a.jsx)(c.A, {
                      delay: 0.4,
                      children: "Capturing Life's"
                    }),
                    (0, a.jsx)("br", {}),
                    (0, a.jsx)(c.A, { delay: 0.6, children: "Most Beautiful" }),
                    (0, a.jsx)("br", {}),
                    (0, a.jsx)("span", {
                      className: "italic",
                      children: (0, a.jsx)(c.A, {
                        delay: 0.8,
                        children: "Moments"
                      })
                    })
                  ]
                }),
                (0, a.jsx)(d.P.p, {
                  className:
                    "text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed",
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 1 },
                  children:
                    "Award-winning photographer specializing in portraits, weddings, and commercial work. Based in New York, available worldwide."
                }),
                (0, a.jsx)(d.P.div, {
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 1.2 },
                  children: (0, a.jsx)(m.A, {
                    children: (0, a.jsxs)(o(), {
                      href: "#work",
                      className:
                        "group relative inline-flex items-center gap-3 bg-primary-foreground text-primary px-10 py-4 text-sm tracking-widest uppercase overflow-hidden",
                      "data-cursor-hover": !0,
                      children: [
                        (0, a.jsx)("span", {
                          className:
                            "relative z-10 transition-colors duration-500 group-hover:text-primary-foreground",
                          children: "View My Work"
                        }),
                        (0, a.jsx)(d.P.span, {
                          className: "absolute inset-0 bg-primary",
                          initial: { x: "-100%" },
                          whileHover: { x: 0 },
                          transition: {
                            duration: 0.4,
                            ease: [0.33, 1, 0.68, 1]
                          }
                        })
                      ]
                    })
                  })
                })
              ]
            }),
            (0, a.jsx)(d.P.div, {
              className: "absolute bottom-10 left-1/2 -translate-x-1/2 z-10",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.5 },
              children: (0, a.jsx)(d.P.div, {
                className:
                  "w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center",
                animate: { y: [0, 10, 0] },
                transition: { duration: 2, repeat: 1 / 0 },
                children: (0, a.jsx)(d.P.div, {
                  className:
                    "w-1 h-2 bg-primary-foreground/70 rounded-full mt-2",
                  animate: { opacity: [1, 0, 1], y: [0, 10, 0] },
                  transition: { duration: 2, repeat: 1 / 0 }
                })
              })
            })
          ]
        });
      }
    },
    3143: (e, t, r) => {
      Promise.resolve().then(r.bind(r, 1673)),
        Promise.resolve().then(r.bind(r, 4764)),
        Promise.resolve().then(r.bind(r, 5058)),
        Promise.resolve().then(r.bind(r, 8503)),
        Promise.resolve().then(r.bind(r, 1309)),
        Promise.resolve().then(r.bind(r, 2882)),
        Promise.resolve().then(r.bind(r, 5905)),
        Promise.resolve().then(r.bind(r, 138)),
        Promise.resolve().then(r.bind(r, 3522));
    },
    3522: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => o });
      var a = r(5155),
        i = r(2115),
        s = r(3556);
      function o(e) {
        let { children: t } = e;
        return (
          (0, i.useEffect)(() => {
            let e = new s.A({
              duration: 1.2,
              easing: (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
              orientation: "vertical",
              gestureOrientation: "vertical",
              smoothWheel: !0
            });
            return (
              requestAnimationFrame(function t(r) {
                e.raf(r), requestAnimationFrame(t);
              }),
              () => {
                e.destroy();
              }
            );
          }, []),
          (0, a.jsx)(a.Fragment, { children: t })
        );
      }
    },
    4764: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => P });
      var a = r(5155),
        i = r(2115),
        s = r(4570),
        o = r(951),
        n = r(3664),
        l = r(9141),
        d = r(1873),
        c = r(7161),
        m = r(8085),
        u = r(7013),
        x = r(6673),
        p = r(3101),
        h = r(2821),
        g = r(5889);
      function f() {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
          t[r] = arguments[r];
        return (0, g.QP)((0, h.$)(t));
      }
      let y = (0, p.F)(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
          {
            variants: {
              variant: {
                default:
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                destructive:
                  "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline:
                  "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                secondary:
                  "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline"
              },
              size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10"
              }
            },
            defaultVariants: { variant: "default", size: "default" }
          }
        ),
        b = i.forwardRef((e, t) => {
          let { className: r, variant: i, size: s, asChild: o = !1, ...n } = e,
            l = o ? x.DX : "button";
          return (0, a.jsx)(l, {
            className: f(y({ variant: i, size: s, className: r })),
            ref: t,
            ...n
          });
        });
      b.displayName = "Button";
      let v = i.forwardRef((e, t) => {
        let { className: r, type: i, ...s } = e;
        return (0, a.jsx)("input", {
          type: i,
          className: f(
            "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            r
          ),
          ref: t,
          ...s
        });
      });
      v.displayName = "Input";
      let j = i.forwardRef((e, t) => {
        let { className: r, ...i } = e;
        return (0, a.jsx)("textarea", {
          className: f(
            "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            r
          ),
          ref: t,
          ...i
        });
      });
      j.displayName = "Textarea";
      var N = r(9787),
        w = r(9813);
      function P() {
        let [e, t] = (0, i.useState)({
            name: "",
            email: "",
            subject: "",
            message: ""
          }),
          [r, x] = (0, i.useState)(!1),
          [p, h] = (0, i.useState)(!1),
          g = (0, i.useRef)(null),
          f = (0, s.W)(g, { once: !0, margin: "-100px" }),
          y = async (e) => {
            e.preventDefault(),
              x(!0),
              await new Promise((e) => setTimeout(e, 1e3)),
              x(!1),
              h(!0),
              t({ name: "", email: "", subject: "", message: "" });
          };
        return (0, a.jsx)("section", {
          id: "contact",
          ref: g,
          className: "py-32 px-6 bg-secondary",
          children: (0, a.jsx)("div", {
            className: "max-w-7xl mx-auto",
            children: (0, a.jsxs)("div", {
              className: "grid lg:grid-cols-2 gap-20",
              children: [
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsx)(o.P.p, {
                      className:
                        "text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4",
                      initial: { opacity: 0, y: 20 },
                      animate: f ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                      transition: { duration: 0.6 },
                      children: "Get In Touch"
                    }),
                    (0, a.jsxs)("h2", {
                      className: "font-serif text-4xl md:text-5xl mb-8",
                      children: [
                        (0, a.jsx)(N.A, { children: "Let's Create Something" }),
                        (0, a.jsx)("br", {}),
                        (0, a.jsx)("span", {
                          className: "italic",
                          children: (0, a.jsx)(N.A, {
                            delay: 0.2,
                            children: "Beautiful"
                          })
                        })
                      ]
                    }),
                    (0, a.jsx)(o.P.p, {
                      className:
                        "text-muted-foreground leading-relaxed mb-12 max-w-md",
                      initial: { opacity: 0, y: 20 },
                      animate: f ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                      transition: { duration: 0.6, delay: 0.3 },
                      children:
                        "Ready to discuss your project? Whether you have a clear vision or need guidance, I'd love to hear from you. Reach out and let's start the conversation."
                    }),
                    (0, a.jsx)(o.P.div, {
                      className: "space-y-6 mb-12",
                      initial: { opacity: 0, y: 20 },
                      animate: f ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                      transition: { duration: 0.6, delay: 0.4 },
                      children: [
                        {
                          icon: n.A,
                          label: "Email",
                          value: "hello@sarahmitchell.com"
                        },
                        {
                          icon: l.A,
                          label: "Phone",
                          value: "+1 (555) 123-4567"
                        },
                        {
                          icon: d.A,
                          label: "Studio",
                          value: "123 Creative Street, New York, NY 10001"
                        }
                      ].map((e, t) =>
                        (0, a.jsxs)(
                          o.P.div,
                          {
                            className: "flex items-center gap-5 group",
                            whileHover: { x: 10 },
                            transition: { duration: 0.3 },
                            children: [
                              (0, a.jsx)("div", {
                                className:
                                  "w-14 h-14 bg-background flex items-center justify-center group-hover:bg-foreground transition-colors duration-300",
                                children: (0, a.jsx)(e.icon, {
                                  className:
                                    "w-5 h-5 text-muted-foreground group-hover:text-background transition-colors duration-300"
                                })
                              }),
                              (0, a.jsxs)("div", {
                                children: [
                                  (0, a.jsx)("p", {
                                    className:
                                      "text-xs text-muted-foreground uppercase tracking-wide",
                                    children: e.label
                                  }),
                                  (0, a.jsx)("p", {
                                    className: "text-sm",
                                    children: e.value
                                  })
                                ]
                              })
                            ]
                          },
                          e.label
                        )
                      )
                    }),
                    (0, a.jsx)(o.P.div, {
                      className: "flex gap-4",
                      initial: { opacity: 0, y: 20 },
                      animate: f ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                      transition: { duration: 0.6, delay: 0.5 },
                      children: (0, a.jsx)(w.A, {
                        children: (0, a.jsx)("a", {
                          href: "https://instagram.com",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "w-14 h-14 border border-border flex items-center justify-center hover:bg-foreground hover:border-foreground group transition-colors duration-300",
                          "aria-label": "Instagram",
                          children: (0, a.jsx)(c.A, {
                            className:
                              "w-5 h-5 group-hover:text-background transition-colors duration-300"
                          })
                        })
                      })
                    })
                  ]
                }),
                (0, a.jsx)(o.P.div, {
                  className: "bg-background p-10 md:p-14",
                  initial: { opacity: 0, x: 50 },
                  animate: f ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 },
                  transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
                  children: p
                    ? (0, a.jsxs)(o.P.div, {
                        className:
                          "h-full flex flex-col items-center justify-center text-center py-12",
                        initial: { opacity: 0, scale: 0.9 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.5 },
                        children: [
                          (0, a.jsx)(o.P.div, {
                            className:
                              "w-20 h-20 bg-secondary flex items-center justify-center mb-8",
                            initial: { rotate: -180, opacity: 0 },
                            animate: { rotate: 0, opacity: 1 },
                            transition: { duration: 0.6, delay: 0.2 },
                            children: (0, a.jsx)(m.A, {
                              className: "w-8 h-8 text-muted-foreground"
                            })
                          }),
                          (0, a.jsx)("h3", {
                            className: "font-serif text-2xl mb-3",
                            children: "Message Sent!"
                          }),
                          (0, a.jsx)("p", {
                            className: "text-muted-foreground text-sm mb-8",
                            children:
                              "Thank you for reaching out. I'll get back to you within 24-48 hours."
                          }),
                          (0, a.jsx)(w.A, {
                            children: (0, a.jsx)("button", {
                              onClick: () => h(!1),
                              className:
                                "text-sm underline text-muted-foreground hover:text-foreground transition-colors",
                              children: "Send another message"
                            })
                          })
                        ]
                      })
                    : (0, a.jsxs)("form", {
                        onSubmit: y,
                        className: "space-y-8",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "grid sm:grid-cols-2 gap-8",
                            children: [
                              (0, a.jsxs)("div", {
                                className: "group",
                                children: [
                                  (0, a.jsx)("label", {
                                    htmlFor: "name",
                                    className:
                                      "text-xs text-muted-foreground uppercase tracking-wide block mb-3",
                                    children: "Your Name"
                                  }),
                                  (0, a.jsx)(v, {
                                    id: "name",
                                    value: e.name,
                                    onChange: (r) =>
                                      t({ ...e, name: r.target.value }),
                                    required: !0,
                                    className:
                                      "rounded-none border-0 border-b border-border bg-transparent focus:border-foreground transition-colors px-0"
                                  })
                                ]
                              }),
                              (0, a.jsxs)("div", {
                                className: "group",
                                children: [
                                  (0, a.jsx)("label", {
                                    htmlFor: "email",
                                    className:
                                      "text-xs text-muted-foreground uppercase tracking-wide block mb-3",
                                    children: "Email Address"
                                  }),
                                  (0, a.jsx)(v, {
                                    id: "email",
                                    type: "email",
                                    value: e.email,
                                    onChange: (r) =>
                                      t({ ...e, email: r.target.value }),
                                    required: !0,
                                    className:
                                      "rounded-none border-0 border-b border-border bg-transparent focus:border-foreground transition-colors px-0"
                                  })
                                ]
                              })
                            ]
                          }),
                          (0, a.jsxs)("div", {
                            className: "group",
                            children: [
                              (0, a.jsx)("label", {
                                htmlFor: "subject",
                                className:
                                  "text-xs text-muted-foreground uppercase tracking-wide block mb-3",
                                children: "Subject"
                              }),
                              (0, a.jsx)(v, {
                                id: "subject",
                                value: e.subject,
                                onChange: (r) =>
                                  t({ ...e, subject: r.target.value }),
                                required: !0,
                                placeholder:
                                  "e.g., Wedding Inquiry, Portrait Session",
                                className:
                                  "rounded-none border-0 border-b border-border bg-transparent focus:border-foreground transition-colors px-0"
                              })
                            ]
                          }),
                          (0, a.jsxs)("div", {
                            className: "group",
                            children: [
                              (0, a.jsx)("label", {
                                htmlFor: "message",
                                className:
                                  "text-xs text-muted-foreground uppercase tracking-wide block mb-3",
                                children: "Message"
                              }),
                              (0, a.jsx)(j, {
                                id: "message",
                                value: e.message,
                                onChange: (r) =>
                                  t({ ...e, message: r.target.value }),
                                required: !0,
                                rows: 4,
                                placeholder: "Tell me about your project...",
                                className:
                                  "rounded-none border-0 border-b border-border bg-transparent focus:border-foreground transition-colors px-0 resize-none"
                              })
                            ]
                          }),
                          (0, a.jsx)(w.A, {
                            className: "w-full",
                            children: (0, a.jsx)(b, {
                              type: "submit",
                              className:
                                "w-full rounded-none h-14 text-sm tracking-widest uppercase group relative overflow-hidden",
                              disabled: r,
                              children: (0, a.jsxs)("span", {
                                className:
                                  "relative z-10 flex items-center justify-center gap-3",
                                children: [
                                  r ? "Sending..." : "Send Message",
                                  (0, a.jsx)(u.A, {
                                    className:
                                      "w-4 h-4 group-hover:rotate-45 transition-transform duration-300"
                                  })
                                ]
                              })
                            })
                          })
                        ]
                      })
                })
              ]
            })
          })
        });
      }
    },
    5058: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => l });
      var a = r(5155),
        i = r(2115),
        s = r(3350),
        o = r(3327),
        n = r(951);
      function l() {
        let [e, t] = (0, i.useState)(!1),
          [r, l] = (0, i.useState)(!1),
          d = (0, s.d)(-100),
          c = (0, s.d)(-100),
          m = { damping: 25, stiffness: 400 },
          u = (0, o.z)(d, m),
          x = (0, o.z)(c, m);
        return (
          (0, i.useEffect)(() => {
            let e = (e) => {
                d.set(e.clientX), c.set(e.clientY), l(!0);
              },
              r = (e) => {
                e.target.closest("a, button, [data-cursor-hover]") && t(!0);
              },
              a = (e) => {
                e.target.closest("a, button, [data-cursor-hover]") && t(!1);
              },
              i = () => l(!1);
            return (
              window.addEventListener("mousemove", e),
              window.addEventListener("mouseover", r),
              window.addEventListener("mouseout", a),
              document.addEventListener("mouseleave", i),
              () => {
                window.removeEventListener("mousemove", e),
                  window.removeEventListener("mouseover", r),
                  window.removeEventListener("mouseout", a),
                  document.removeEventListener("mouseleave", i);
              }
            );
          }, [d, c]),
          (0, a.jsxs)(a.Fragment, {
            children: [
              (0, a.jsx)(n.P.div, {
                className:
                  "fixed top-0 left-0 w-4 h-4 bg-foreground rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block",
                style: {
                  x: u,
                  y: x,
                  translateX: "-50%",
                  translateY: "-50%",
                  opacity: +!!r
                },
                animate: { scale: e ? 2.5 : 1 },
                transition: { duration: 0.2 }
              }),
              (0, a.jsx)(n.P.div, {
                className:
                  "fixed top-0 left-0 w-10 h-10 border border-foreground/30 rounded-full pointer-events-none z-[9998] hidden md:block",
                style: {
                  x: u,
                  y: x,
                  translateX: "-50%",
                  translateY: "-50%",
                  opacity: +!!r
                },
                animate: { scale: e ? 1.5 : 1, opacity: 0.5 * !e },
                transition: { duration: 0.3 }
              })
            ]
          })
        );
      }
    },
    5905: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => h });
      var a = r(5155),
        i = r(2115),
        s = r(4570),
        o = r(951),
        n = r(6497),
        l = r(5229),
        d = r(5626),
        c = r(2987),
        m = r(9787),
        u = r(9813);
      let x = [
          {
            id: 1,
            title: "Summer Wedding",
            category: "Weddings",
            image:
              "https://plus.unsplash.com/premium_photo-1661347876191-dd1d98a9bcbc?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "A beautiful summer wedding at a vineyard estate"
          },
          {
            id: 2,
            title: "Corporate Portraits",
            category: "Commercial",
            image:
              "https://images.unsplash.com/photo-1612124119733-d23933139790?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Executive portraits for Fortune 500 companies"
          },
          {
            id: 3,
            title: "Urban Fashion",
            category: "Fashion",
            image:
              "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Editorial shoot for Vogue magazine"
          },
          {
            id: 4,
            title: "Family Moments",
            category: "Portraits",
            image:
              "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=800&fit=crop&q=80",
            description: "Capturing genuine family connections"
          },
          {
            id: 5,
            title: "Product Launch",
            category: "Commercial",
            image:
              "https://images.unsplash.com/photo-1573840392209-b86f20e63c66?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Luxury brand product photography"
          },
          {
            id: 6,
            title: "Intimate Ceremony",
            category: "Weddings",
            image:
              "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "An intimate garden wedding celebration"
          },
          {
            id: 7,
            title: "Artist Portrait",
            category: "Portraits",
            image:
              "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            description: "Portrait series of contemporary artists"
          },
          {
            id: 8,
            title: "Culinary Arts",
            category: "Commercial",
            image:
              "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&h=800&fit=crop&q=80",
            description: "Food photography for Michelin-star restaurants"
          }
        ],
        p = ["All", "Weddings", "Portraits", "Commercial", "Fashion"];
      function h() {
        let [e, t] = (0, i.useState)("All"),
          [r, h] = (0, i.useState)(null),
          [g, f] = (0, i.useState)(null),
          y = (0, i.useRef)(null),
          b = (0, s.W)(y, { once: !0, margin: "-100px" }),
          v = "All" === e ? x : x.filter((t) => t.category === e),
          j = r ? v.findIndex((e) => e.id === r.id) : -1,
          N = (e) => {
            if (!r) return;
            let t =
              "prev" === e ? (j - 1 + v.length) % v.length : (j + 1) % v.length;
            h(v[t]);
          };
        return (0, a.jsx)("section", {
          id: "work",
          ref: y,
          className: "py-32 px-6 bg-background",
          children: (0, a.jsxs)("div", {
            className: "max-w-7xl mx-auto",
            children: [
              (0, a.jsxs)(o.P.div, {
                className:
                  "mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6",
                initial: { opacity: 0 },
                animate: b ? { opacity: 1 } : { opacity: 0 },
                transition: { duration: 0.8 },
                children: [
                  (0, a.jsxs)("div", {
                    children: [
                      (0, a.jsx)(o.P.p, {
                        className:
                          "text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4",
                        initial: { opacity: 0, x: -20 },
                        animate: b
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -20 },
                        transition: { duration: 0.6 },
                        children: "Portfolio"
                      }),
                      (0, a.jsx)("h2", {
                        className: "font-serif text-4xl md:text-6xl",
                        children: (0, a.jsx)(m.A, { children: "Selected Work" })
                      })
                    ]
                  }),
                  (0, a.jsx)("div", {
                    className: "flex flex-wrap gap-3",
                    children: p.map((r, i) =>
                      (0, a.jsx)(
                        u.A,
                        {
                          children: (0, a.jsxs)(o.P.button, {
                            onClick: () => t(r),
                            className:
                              "relative text-sm tracking-wide px-5 py-2.5 transition-colors overflow-hidden ".concat(
                                e === r
                                  ? "text-primary-foreground"
                                  : "text-muted-foreground hover:text-foreground"
                              ),
                            initial: { opacity: 0, y: 20 },
                            animate: b
                              ? { opacity: 1, y: 0 }
                              : { opacity: 0, y: 20 },
                            transition: { duration: 0.5, delay: 0.05 * i },
                            "data-cursor-hover": !0,
                            children: [
                              (0, a.jsx)("span", {
                                className: "relative z-10",
                                children: r
                              }),
                              e === r &&
                                (0, a.jsx)(o.P.span, {
                                  className: "absolute inset-0 bg-primary",
                                  layoutId: "activeCategory",
                                  transition: {
                                    type: "spring",
                                    bounce: 0.2,
                                    duration: 0.6
                                  }
                                })
                            ]
                          })
                        },
                        r
                      )
                    )
                  })
                ]
              }),
              (0, a.jsx)(o.P.div, {
                className:
                  "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",
                layout: !0,
                children: (0, a.jsx)(n.N, {
                  mode: "popLayout",
                  children: v.map((e, t) =>
                    (0, a.jsxs)(
                      o.P.div,
                      {
                        layout: !0,
                        initial: { opacity: 0, scale: 0.9 },
                        animate: { opacity: 1, scale: 1 },
                        exit: { opacity: 0, scale: 0.9 },
                        transition: { duration: 0.5, delay: 0.05 * t },
                        className:
                          "group relative aspect-[3/4] overflow-hidden cursor-pointer",
                        onClick: () => h(e),
                        onMouseEnter: () => f(e.id),
                        onMouseLeave: () => f(null),
                        "data-cursor-hover": !0,
                        children: [
                          (0, a.jsx)(o.P.img, {
                            src: e.image || "/placeholder.svg",
                            alt: e.title,
                            className: "w-full h-full object-cover",
                            animate: { scale: g === e.id ? 1.1 : 1 },
                            transition: {
                              duration: 0.6,
                              ease: [0.33, 1, 0.68, 1]
                            }
                          }),
                          (0, a.jsx)(o.P.div, {
                            className: "absolute inset-0 bg-foreground/60",
                            initial: { opacity: 0 },
                            animate: { opacity: +(g === e.id) },
                            transition: { duration: 0.3 }
                          }),
                          (0, a.jsxs)(o.P.div, {
                            className:
                              "absolute inset-0 flex flex-col justify-end p-6",
                            initial: { opacity: 0, y: 20 },
                            animate: {
                              opacity: +(g === e.id),
                              y: 20 * (g !== e.id)
                            },
                            transition: { duration: 0.4 },
                            children: [
                              (0, a.jsx)("p", {
                                className:
                                  "text-primary-foreground/70 text-xs tracking-[0.2em] uppercase mb-2",
                                children: e.category
                              }),
                              (0, a.jsx)("h3", {
                                className:
                                  "text-primary-foreground font-serif text-2xl",
                                children: e.title
                              })
                            ]
                          })
                        ]
                      },
                      e.id
                    )
                  )
                })
              }),
              (0, a.jsx)(n.N, {
                children:
                  r &&
                  (0, a.jsxs)(o.P.div, {
                    className:
                      "fixed inset-0 z-50 bg-foreground/98 flex items-center justify-center p-4",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.3 },
                    children: [
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)("button", {
                          onClick: () => h(null),
                          className:
                            "absolute top-8 right-8 text-primary-foreground hover:text-primary-foreground/70 transition-colors",
                          "aria-label": "Close lightbox",
                          children: (0, a.jsx)(l.A, { className: "w-8 h-8" })
                        })
                      }),
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)("button", {
                          onClick: () => N("prev"),
                          className:
                            "absolute left-8 text-primary-foreground hover:text-primary-foreground/70 transition-colors",
                          "aria-label": "Previous image",
                          children: (0, a.jsx)(d.A, { className: "w-8 h-8" })
                        })
                      }),
                      (0, a.jsxs)(o.P.div, {
                        className:
                          "max-w-5xl max-h-[85vh] flex flex-col items-center",
                        initial: { scale: 0.9, opacity: 0 },
                        animate: { scale: 1, opacity: 1 },
                        exit: { scale: 0.9, opacity: 0 },
                        transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
                        children: [
                          (0, a.jsx)(
                            o.P.img,
                            {
                              src: r.image || "/placeholder.svg",
                              alt: r.title,
                              className: "max-h-[70vh] object-contain",
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              exit: { opacity: 0 },
                              transition: { duration: 0.3 }
                            },
                            r.id
                          ),
                          (0, a.jsxs)(o.P.div, {
                            className: "text-center mt-8",
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 0.2 },
                            children: [
                              (0, a.jsx)("p", {
                                className:
                                  "text-primary-foreground/50 text-xs tracking-[0.2em] uppercase mb-2",
                                children: r.category
                              }),
                              (0, a.jsx)("h3", {
                                className:
                                  "text-primary-foreground font-serif text-2xl mb-2",
                                children: r.title
                              }),
                              (0, a.jsx)("p", {
                                className: "text-primary-foreground/70 text-sm",
                                children: r.description
                              })
                            ]
                          })
                        ]
                      }),
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)("button", {
                          onClick: () => N("next"),
                          className:
                            "absolute right-8 text-primary-foreground hover:text-primary-foreground/70 transition-colors",
                          "aria-label": "Next image",
                          children: (0, a.jsx)(c.A, { className: "w-8 h-8" })
                        })
                      })
                    ]
                  })
              })
            ]
          })
        });
      }
    },
    8503: (e, t, r) => {
      "use strict";
      r.d(t, { default: () => x });
      var a = r(5155),
        i = r(2115),
        s = r(2619),
        o = r.n(s),
        n = r(7161),
        l = r(3664),
        d = r(562),
        c = r(4570),
        m = r(951),
        u = r(9813);
      function x() {
        let e = (0, i.useRef)(null),
          t = (0, c.W)(e, { once: !0, margin: "-50px" });
        return (0, a.jsx)("footer", {
          ref: e,
          className: "py-16 px-6 border-t border-border bg-background",
          children: (0, a.jsxs)("div", {
            className: "max-w-7xl mx-auto",
            children: [
              (0, a.jsxs)("div", {
                className:
                  "flex flex-col md:flex-row items-center justify-between gap-8 mb-12",
                children: [
                  (0, a.jsxs)(m.P.div, {
                    className: "text-center md:text-left",
                    initial: { opacity: 0, y: 20 },
                    animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.6 },
                    children: [
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)(o(), {
                          href: "/",
                          className: "font-serif text-2xl tracking-wide",
                          children: "Sarah Mitchell"
                        })
                      }),
                      (0, a.jsx)("p", {
                        className: "text-muted-foreground text-sm mt-2",
                        children: "Professional Photography"
                      })
                    ]
                  }),
                  (0, a.jsx)(m.P.nav, {
                    className: "flex items-center gap-10",
                    initial: { opacity: 0, y: 20 },
                    animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.6, delay: 0.1 },
                    children: ["Work", "About", "Services", "Contact"].map(
                      (e) =>
                        (0, a.jsx)(
                          u.A,
                          {
                            children: (0, a.jsxs)(o(), {
                              href: "#".concat(e.toLowerCase()),
                              className:
                                "text-sm text-muted-foreground hover:text-foreground transition-colors relative group",
                              children: [
                                e,
                                (0, a.jsx)("span", {
                                  className:
                                    "absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full"
                                })
                              ]
                            })
                          },
                          e
                        )
                    )
                  }),
                  (0, a.jsxs)(m.P.div, {
                    className: "flex items-center gap-4",
                    initial: { opacity: 0, y: 20 },
                    animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
                    transition: { duration: 0.6, delay: 0.2 },
                    children: [
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)("a", {
                          href: "https://instagram.com",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "w-12 h-12 border border-border flex items-center justify-center hover:bg-foreground hover:border-foreground group transition-colors duration-300",
                          "aria-label": "Instagram",
                          children: (0, a.jsx)(n.A, {
                            className:
                              "w-5 h-5 group-hover:text-background transition-colors duration-300"
                          })
                        })
                      }),
                      (0, a.jsx)(u.A, {
                        children: (0, a.jsx)("a", {
                          href: "mailto:hello@sarahmitchell.com",
                          className:
                            "w-12 h-12 border border-border flex items-center justify-center hover:bg-foreground hover:border-foreground group transition-colors duration-300",
                          "aria-label": "Email",
                          children: (0, a.jsx)(l.A, {
                            className:
                              "w-5 h-5 group-hover:text-background transition-colors duration-300"
                          })
                        })
                      })
                    ]
                  })
                ]
              }),
              (0, a.jsxs)(m.P.div, {
                className:
                  "pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4",
                initial: { opacity: 0 },
                animate: t ? { opacity: 1 } : { opacity: 0 },
                transition: { duration: 0.6, delay: 0.3 },
                children: [
                  (0, a.jsxs)("div", {
                    className: "text-center md:text-left",
                    children: [
                      (0, a.jsxs)("p", {
                        className: "text-muted-foreground text-xs",
                        children: [
                          "\xa9 ",
                          new Date().getFullYear(),
                          " Sarah Mitchell Photography. All rights reserved."
                        ]
                      }),
                      (0, a.jsxs)("p", {
                        className: "text-muted-foreground text-xs mt-2",
                        children: [
                          "Made with love by ",
                          (0, a.jsx)("span", {
                            className: "text-foreground font-medium",
                            children: "jahneer"
                          })
                        ]
                      })
                    ]
                  }),
                  (0, a.jsx)(u.A, {
                    children: (0, a.jsx)("button", {
                      onClick: () => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      },
                      className:
                        "w-12 h-12 border border-border flex items-center justify-center hover:bg-foreground hover:border-foreground group transition-colors duration-300",
                      "aria-label": "Back to top",
                      children: (0, a.jsx)(d.A, {
                        className:
                          "w-5 h-5 group-hover:text-background transition-colors duration-300"
                      })
                    })
                  })
                ]
              })
            ]
          })
        });
      }
    },
    9787: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      var a = r(5155),
        i = r(2115),
        s = r(4570),
        o = r(951);
      function n(e) {
        let { children: t, className: r = "", delay: n = 0 } = e,
          l = (0, i.useRef)(null),
          d = (0, s.W)(l, { once: !0, margin: "-100px" }),
          c = t.split(" ");
        return (0, a.jsx)("span", {
          ref: l,
          className: "inline-block ".concat(r),
          children: c.map((e, t) =>
            (0, a.jsxs)(
              "span",
              {
                className: "inline-block overflow-hidden",
                children: [
                  (0, a.jsx)(o.P.span, {
                    className: "inline-block",
                    initial: { y: "100%" },
                    animate: d ? { y: 0 } : { y: "100%" },
                    transition: {
                      duration: 0.5,
                      ease: [0.33, 1, 0.68, 1],
                      delay: n + 0.05 * t
                    },
                    children: e
                  }),
                  t < c.length - 1 && "\xa0"
                ]
              },
              t
            )
          )
        });
      }
    },
    9813: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => o });
      var a = r(5155),
        i = r(2115),
        s = r(951);
      function o(e) {
        let { children: t, className: r = "" } = e,
          o = (0, i.useRef)(null),
          [n, l] = (0, i.useState)({ x: 0, y: 0 });
        return (0, a.jsx)(s.P.div, {
          ref: o,
          className: r,
          onMouseMove: (e) => {
            if (!o.current) return;
            let { clientX: t, clientY: r } = e,
              {
                left: a,
                top: i,
                width: s,
                height: n
              } = o.current.getBoundingClientRect();
            l({ x: (t - a - s / 2) * 0.3, y: (r - i - n / 2) * 0.3 });
          },
          onMouseLeave: () => {
            l({ x: 0, y: 0 });
          },
          animate: { x: n.x, y: n.y },
          transition: { type: "spring", stiffness: 150, damping: 15 },
          children: t
        });
      }
    }
  },
  (e) => {
    e.O(0, [562, 441, 255, 358], () => e((e.s = 3143))), (_N_E = e.O());
  }
]);
