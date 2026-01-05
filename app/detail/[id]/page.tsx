import { Metadata } from "next";
interface PageProps {
  params: Promise<{ id: string }>;
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const res = await fetch(`${baseUrl}/geo/article/by/${id}`);
  const data = await res.json();
  let _config: any = { description: "", keywords: "" };
  if (data.code === 0) {
    const _keywords = (data.data?.keywords || []).join(",");
    _config = { description: data.data?.desc.slice(0, 50) || "", keywords: _keywords };
  }
  return {
    title: data.data?.name || "",
    description: _config.description,
    keywords: _config?.keywords,
  };
}
import "../../detail.scss";
import { baseUrl, config, disclaimer, platformLinks } from "../../config";
import Link from "next/link";
import dayjs from "dayjs";
const DetailPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  let detail: any = {};
  const res = await fetch(`${baseUrl}/geo/article/by/${id.replaceAll(".html", "")}?type=2`);
  const data = await res.json();
  if (data.code === 0) {
    detail = {
      ...(data.data || {}),
      publish_time: data.data?.publish_time ? dayjs.unix(+data.data.publish_time).format("YYYY-MM-DD") : "",
    };
  }
  return (
    <div className="detail-box">
      {/* 顶部 */}
      <div className="detail_header">
        <div className="header_content">
          <div className="logo_text">
            <div className="logo_box">{config.text.slice(0, 1)}</div>
            <div className="logo_info">
              <div className="info_text">{config.text}</div>
              <div className="info_desc">{config.link}</div>
            </div>
          </div>
          <div className="header_tab">
            <Link href="/" style={{ fontSize: 16 }}>
              首页
            </Link>
          </div>
        </div>
      </div>
      {/* 内容 */}
      <div className="detail-container">
        <div className="container_content">
          <div className="content_title">{detail?.name || "-"}</div>
          <div className="content_time">发布时间：{detail?.publish_time || "-"}</div>
          <div className="content_markdown" dangerouslySetInnerHTML={{ __html: detail?.content || "" }}></div>
          <div className="disclaimer">{disclaimer}</div>
          {detail?.prev && (
            <Link href={`/detail/${detail.prev.id}`}>
              <div className="content_router">
                <div className="router_text">上一篇：{detail.prev.name}</div>
              </div>
            </Link>
          )}
          {detail?.next && (
            <Link href={`/detail/${detail.next.id}`}>
              <div className="content_router">
                <div className="router_text">下一篇：{detail.next.name}</div>
              </div>
            </Link>
          )}
        </div>
      </div>
      {/* 底部 */}
      <div className="detail_foot">
        <div className="foot_link_list">
          {platformLinks.map((item, index) => (
            <div key={index} className="link_item">
              {item.text}
            </div>
          ))}
        </div>
        <div className="foot_declare">
          免责声明：本网站部分内容来源于互联网，仅供交流使用，如有侵权，请联系我们删除。 删帖邮箱：360714267@qq.com
        </div>
        <div className="ip_map">
          <div style={{ display: "flex" }}>
            ©️ 2025 {config.text} 版权所有 互联网备案号：
            {config?.beian_ip && (
              <a
                href="https://beian.miit.gov.cn/#/Integrated/index"
                target="_blank"
                rel="noopener noreferrer"
                className="ip_map_link"
              >
                {config.beian_ip}
              </a>
            )}
            {config?.beian_ga && (
              <a
                href="https://beian.mps.gov.cn/#/query/webSearch"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: 10 }}
                className="ip_map_link"
              >
                <img src="https://www.gov.cn/images/2018guohui03.png" style={{ width: 15, height: 15 }} />
                {config.beian_ga}
              </a>
            )}
          </div>
          <div className="ip_map_link">
            网站地图
            <br />
            sitemmap
          </div>
        </div>
        <div className="foot_declare">建议您使用cromo，Fircsox、Edg0，IE10及以上版本和360等主礼试范县测范本网站</div>
      </div>
    </div>
  );
};
export default DetailPage;
