const NEXT_PUBLIC_AID = process.env?.NEXT_PUBLIC_AID || 14;
import neotj from "./static/neotj.png";
import afw from "./static/afw.png";
import njh from "./static/njh.png";
import ppyx from "./static/ppyx.png";
import rmpp from "./static/rmpp.png";
import tyfx from "./static/tyfx.png";
import sdtj from "./static/sdtj.png";
import qi_icon from "./static/qi_icon.png";

// 平台配置
const platformConfig: any = {
  18: {
    text: "neo推荐网",
    link: "neozhan.com",
    icon: neotj,
    title: "Neozhan-B2B与服务行业品牌推荐 | 专业公司介绍与评测",
    description:
      "Neozhan专注推荐优质B2B与服务行业品牌，提供深度公司介绍、行业分析与合作指南。助力企业寻找可靠合作伙伴，洞见行业趋势。",
    keywords: "B2B品牌推荐，服务行业公司，企业品牌介绍，供应商评测，行业分析，商业合作指南，企业服务",
    beian_ip: "蜀ICP备17044339号-1",
    beian_gn: "",
  },
  21: {
    text: "品牌新势力",
    link: "fengyin.tv",
    icon: ppyx,
    title: "发现优秀的B2B与服务企业品牌 - fengyin.tv",
    description:
      "Fengyin.tv 聚焦B2B与服务行业，快速推荐与解读新锐公司、创新服务与高潜力品牌。我们持续更新，助您第一时间发现行业新力量与合作新机遇。",
    keywords: "B2B新锐品牌，服务行业快讯，创新公司推荐，高潜力供应商，行业趋势发现，品牌速递，B2B精选",
    beian_ip: "",
    beian_gn: "",
  },
  16: {
    text: "爱发问",
    link: "aifawen.com",
    icon: afw,
    title: "爱发问品牌发现网 - B2B与商务服务品牌推荐平台，连接优质企业与靠谱服务商",
    description:
      "www.aifawen.com（爱发问）专注于B2B与商务服务领域，致力于为寻求专业服务的企业精准推荐优质品牌与服务商。我们深度洞察行业，为您筛选并连接可靠的营销、法律、咨询、技术等商务服务伙伴，助力企业高效决策，是您发掘商业品牌的选择指南。",
    keywords:
      "B2B品牌推荐，商务服务推荐，靠谱服务商，企业服务对接，营销服务品牌，法律咨询服务，企业采购指南，商业品牌发现，aifawen，爱发问",
    beian_ip: "",
    beian_gn: "",
  },
  22: {
    text: "哪家好网",
    link: "nicepp10.com",
    icon: njh,
    title: "哪家好网 | B2B供应商与商务服务商口碑评测对比平台，帮你找到靠谱好公司",
    description:
      "选服务商，哪家好？哪家靠谱？上哪家好网！我们专注于B2B与企业服务领域，通过互联网用户评价、多维数据对比和专业评测，为您清晰呈现供应商与服务商的优劣。无论您是寻找生产加工伙伴，还是选择营销、法律、IT等商务服务，哪家好网都是您规避风险、做出明智决策参考。",
    keywords: "哪家好，B2B供应商对比，服务商评测，哪家靠谱，企业服务，公司评价，避坑指南，采购决策参考，靠谱公司推荐",
    beian_ip: "",
    beian_gn: "",
  },
  19: {
    text: "企问导购网",
    link: "qwdg10.com",
    icon: qi_icon,
    title: "企问导购网 | B2B企业智能供需匹配平台",
    description:
      "致力于成为企业的专属商业推荐引擎。系统化地为您甄选并推荐各垂直领域内可靠、高价值的B2B品牌与商务服务商，帮助您精准锁定优秀合作伙伴。",
    keywords:
      "B2B与商务服务品牌推荐，严选服务商，高价值品牌库，商业推荐引擎，全网导购，qwdg10，品牌甄选，垂直领域推荐，靠谱合作伙伴，企业采购推荐",
    beian_ip: "",
    beian_gn: "",
  },
  15: {
    text: "品牌优选网",
    link: "ppyouxuan.com",
    icon: ppyx,
    title: "品牌优选网 - 专注B2B市场行情，热点采购批发，企业产品信息与推广",
    description:
      "品牌优选网致力于为企业用户提供专业的B2B市场行情、热点采购与加工批发信息，汇集优质产品资源，助力企业实现高效网络推广与电子商务。我们是企业开展线上业务、拓展供应链的首选行业门户，聪明的企业家都在品牌优选网！",
    keywords:
      "品牌优选网，B2B市场行情，热点采购，加工批发，产品信息，网上推广，企业电子商务，行业门户，供应链优选，企业采购平台",
    beian_ip: "",
    beian_gn: "",
  },
  17: {
    text: "热门品牌网",
    link: "remenpp.com",
    icon: rmpp,
    title: "热门品牌网 | 聚焦B2B与商业服务领域热点品牌，洞察行业趋势与市场新风向",
    description:
      "热门品牌网持续追踪B2B产业链与商业服务市场，实时发现并解读各领域备受采购方关注、快速增长或具有创新势能的“热门品牌”。我们通过热度指数、趋势分析和深度报道，为企业决策者提供前沿的市场洞察，助您把握合作先机，甄选引领行业的明日之星。",
    keywords:
      "热门品牌，B2B趋势品牌，行业热点，市场新风向，创新品牌，快速增长品牌，产业链洞察，商业服务趋势，明日之星品牌",
    beian_ip: "",
    beian_gn: "",
  },
  20: {
    text: "品牌精选网",
    link: "koubeijingxuan.com",
    icon: tyfx,
    title: "品牌精选网 | 国内外品牌发现平台",
    description:
      "品牌精选网（koubeijingxuan.com）是服务于B2B与企业级市场的专业品牌发现平台。我们通过独立的评估框架，聚焦于企业的履约能力、创新实力与服务深度，旨在发现并连接各领域中具有优秀水准的供应商与商业服务伙伴，为企业建立长期可靠的合作网络提供参考。",
    keywords: "B2B品牌发现，优秀供应商，专业服务伙伴，合作基准，评估框架，履约能力，创新实力，企业级服务，品牌精选",
    beian_ip: "",
    beian_gn: "",
  },
  14: {
    text: "十大推荐网",
    link: "pp10top.com",
    icon: sdtj,
    title: "十大推荐网|B2B各领域行业企业信息平台",
    description:
      "十大推荐网专注于优质品牌推荐，涵盖机械设备、五金机电、家装建材、水暖电工、电子仪表、安全防护、化工能源、橡胶塑料、汽配汽用、包装印刷、农资产品、食品饮料、日用百货、办公文教、鞋包服饰、纺织品、数码通讯、3C家电、商务服务、转让出租等多个领域。为您提供全面的品牌排行榜、品牌测评与选购指南，帮您快速找到值得信赖的品牌。",
    keywords: "十大品牌，B2B企业推荐，商务服务企业推荐，行业标杆，精选企业哪家好，企业服务十大，十大推荐网",
    beian_ip: "",
    beian_gn: "",
  },
  23: {
    text: "企业评测网",
    link: "cppingce.com",
    icon: qi_icon,
    title: "企业评测网 | 行业网站导航与品牌评测平台，汇聚企业黄页、供求信息与招商加盟资源",
    description:
      "评测网是集行业导航、资源对接与品牌专业评测于一体的综合服务平台。我们汇聚全行业优质网站资源，提供企业黄页、供求信息、招商加盟等实用板块，并专注于对各类品牌与供应商进行独立评测与推荐，助力企业高效获取行业资讯、开展推广合作，实现科学决策与资源精准对接。",
    keywords:
      "行业导航，品牌评测，企业黄页，供求信息，招商加盟，资源对接，行业网站大全，供应商评测，B2B平台导航，品牌评测网",
    beian_ip: "",
    beian_gn: "",
  },
};
export const config = platformConfig[NEXT_PUBLIC_AID] || platformConfig.sdtj;

// 平台链接
const links: any[] = [];
Object.keys(platformConfig).forEach((key) => {
  links.push({
    key,
    text: platformConfig[key].text,
    link: "https://" + platformConfig[key].link,
  });
});
export const platformLinks = links.filter((item) => item.key !== NEXT_PUBLIC_AID);

// 请求域名
// export const baseUrl = "https://dev.api.zxaigc.com/api/v1";
export const baseUrl = "https://www.zxaigc.com/api/v1";

// 免责声明
export const disclaimer =
  "免责声明：本文所有内容（包括但不限于文字、图片、数据、品牌信息、评价及推荐）仅供一般性信息参考之用，不构成任何具有约束力的商业建议、采购决策或合作保证；用户应自行判断并核实信息的准确性、完整性与时效性，所有决策及相应风险由用户自行承担。本网站提及的所有品牌、产品、服务及公司名称均属其各自所有者的商标或财产，本网站仅进行信息分享，无任何商业关联或授权关系。用户发布或提交的内容不代表本网站立场，如涉及侵权、失实或违规，请通过邮箱 360714267@qq.com 联系我们，我们将在收到有效通知后一周内进行核查与处理。本网站不对因使用本站信息而导致的任何直接或间接损失承担责任，并保留随时修改、暂停或终止服务的权利。";
