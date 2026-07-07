
var tl = gsap.timeline({
    scrollTrigger:{
        trigger: '.two',
        start: '0% 95%',
        end: '70% 50%',
        scrub: true,
        // markers: true,
    },
})

tl.to(
    '#fanta',
    {
        top: '120%',
        // rotate: '-300deg',
        left: '0%',
    },
    'orange'
);

tl.to(
    '#laranja-cortada',
    {
        top: '160%',
        left: '23%',
    },
    'orange'
);

tl.to(
    '#laranja',
    {
        width:'15%',
        top: '165%',
        rigt: '10%',
    },
    'orange'
);

tl.to(
    '#folha',
    {
        top:'110%',
        rotate: '800deg',
        left: '70%',
    },
    'orange'
);

tl.to(
    '#folha2',
    {
        top:'110%',
        rotate: '530deg',
        left: '0%',
    },
    'orange'
);

var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger: '.three',
        start: '0% 95%',
        end: '20% 50%',
        scrub: true,
        // markers: true,
    },
})

tl2.from(
    '.lemon1',
    {
        top:'110%',
        rotate: '-90deg',
        left: '-100%',
    },
    'ca'
);

tl2.from(
    '#cocacola',
    {
        top:'110%',
        rotate: '-200deg',
        left: '-100%',
    },
    'ca'
);

tl2.from(
    '.lemon2',
    {
        top:'110%',
        rotate: '90deg',
        right: '100%',
    },
    'ca'
);

tl2.from(
    '#pepsi',
    {
        top:'110%',
        rotate: '200deg',
        right: '100%',
    },
    'ca'
);

tl2.to(
    '#laranja-cortada',
    {
        width: '18%',
        top: '207%',
        left: '41%',
    },
    'ca'
);

tl2.to(
    '#fanta',
    {
        width: '36%',
        top: '218%',
        left: '32%',
    },
    'ca'
);