import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Menu, X, Target, Megaphone, Camera, Palette,
  ChartNoAxesCombined, Mail, Phone, Globe2, Sparkles, Users,
  TrendingUp, Eye, MessageCircle, BarChart3
} from 'lucide-react';
import './style.css';

const projects = [
  {
    name: 'Easy Furniture',
    cat: 'Furniture · Performance Marketing',
    img: '/images/easy-furniture-video.webp',
    desc: 'Product-led creative, on-location video shooting and messaging campaign management.',
    arDesc: 'محتوى إعلاني قائم على عرض المنتج، وتصوير ميداني، وإدارة حملات الرسائل.',
    tag: 'Featured'
  },
  {
    name: 'Easy Office',
    cat: 'Office Furniture · Campaigns',
    img: '/images/easy-office.webp',
    desc: 'Office furniture campaigns and back-to-school creative assets.',
    arDesc: 'حملات الأثاث المكتبي وتصميمات إعلانية موسمية.',
    tag: 'Creative'
  },
  {
    name: 'High Modern Furniture',
    cat: 'Home & Kitchen · Advertising',
    img: '/images/high-modern.webp',
    desc: 'Kitchen offer campaigns, product creatives and paid advertising.',
    arDesc: 'حملات عروض المطابخ وتصميمات المنتجات والإعلانات المدفوعة.',
    tag: 'Advertising'
  },
  {
    name: 'DJEEP Paris',
    cat: 'Consumer Products · Creative Campaigns',
    img: '/images/djeep-campaign.webp',
    desc: 'Promotional campaign concepts and product-focused advertising.',
    arDesc: 'أفكار حملات ترويجية وإعلانات تركز على المنتج.',
    tag: 'Campaign'
  },
  {
    name: 'Bubbly Waffly',
    cat: 'Food & Beverage · Social Content',
    img: '/images/bubbly-waffly.webp',
    desc: 'Food visuals and social-first promotional content.',
    arDesc: 'محتوى بصري للأطعمة وحملات ترويجية مناسبة للسوشيال ميديا.',
    tag: 'Content'
  },
  {
    name: 'Zain Furniture',
    cat: 'Furniture · Product Content',
    img: '/images/zain-furniture.webp',
    desc: 'Product presentation and furniture advertising.',
    arDesc: 'عرض المنتجات والإعلانات الخاصة بالأثاث.',
    tag: 'Creative'
  },
  {
    name: 'Chiclet',
    cat: 'Fashion · Product Marketing',
    img: '/images/chiclet.webp',
    desc: 'Fashion product presentation and collection creatives.',
    arDesc: 'عرض منتجات الموضة وتصميمات المجموعات.',
    tag: 'Fashion'
  }
];

const services = [
  {
    Icon: Target,
    title: 'Marketing Strategy',
    arTitle: 'استراتيجية التسويق',
    desc: 'Planning, audience understanding and campaign direction.',
    arDesc: 'التخطيط وفهم الجمهور وتحديد اتجاه الحملات.',
    image: '/images/service-strategy.webp'
  },
  {
    Icon: Megaphone,
    title: 'Media Buying',
    arTitle: 'إدارة الإعلانات',
    desc: 'Paid campaign management, testing and optimization.',
    arDesc: 'إدارة الحملات المدفوعة والاختبار وتحسين الأداء.',
    image: '/images/service-media-buying.webp'
  },
  {
    Icon: Palette,
    title: 'Creative Direction & Design',
    arTitle: 'التوجيه الإبداعي والتصميم',
    desc: 'Ad concepts, visual direction and graphic design.',
    arDesc: 'أفكار إعلانية وتوجيه بصري وتصميم جرافيك.',
    image: '/images/service-creative.webp'
  },
  {
    Icon: Camera,
    title: 'Video Production',
    arTitle: 'إنتاج الفيديو',
    desc: 'On-location shooting and product-focused content.',
    arDesc: 'التصوير الميداني وصناعة محتوى يبرز المنتجات.',
    image: '/images/service-video.webp'
  },
  {
    Icon: ChartNoAxesCombined,
    title: 'Performance Analysis',
    arTitle: 'تحليل الأداء',
    desc: 'Reading campaign data and identifying opportunities.',
    arDesc: 'تحليل بيانات الحملات واكتشاف فرص التحسين.',
    image: '/images/service-analysis.webp'
  },
  {
    Icon: Users,
    title: 'Team Collaboration',
    arTitle: 'إدارة الفريق الإبداعي',
    desc: 'Guiding editing and creative delivery with the team.',
    arDesc: 'توجيه فريق المونتاج والإشراف على تسليم المحتوى.',
    image: '/images/service-team.webp'
  }
];

const campaigns = [
  {
    name: 'Easy Furniture — AD table Mika',
    arName: 'إيزي فيرنتشر — حملة AD table Mika',
    result: '5,243',
    cost: 'EGP 1.15',
    spend: 'EGP 6,019.94',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
