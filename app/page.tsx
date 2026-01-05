"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Empty, Input, Typography, Image } from "@arco-design/web-react";
import { baseUrl, config, disclaimer, platformLinks } from "./config";
import dayjs from "dayjs";
import "./page.scss";
const HomePage = () => {
  const router = useRouter();
  // 参数
  const [tableData1, setTableData1] = useState<any[]>([]); // 表格数据
  const [tableData2, setTableData2] = useState<any[]>([]); // 表格数据
  const [page, setPage] = useState<number[]>([1, 2, 3, 4, 5]); // 分页
  const [currentPage, setCurrentPage] = useState<number>(0); // 当前页
  const [jumpPage, setJumpPage] = useState<string>(""); // 跳转页
  const [total, setTotal] = useState<number>(0); // 总数
  // 方法
  const commEvent = {
    getTableData: async (current: number, init?: boolean) => {
      const res = await fetch(
        `${baseUrl}/geo/article/by/channel?page=${current}&page_size=${40}&channel_id=${
          process.env?.NEXT_PUBLIC_AID || 14
        }`
      );
      const data = await res.json();
      if (data.code === 0) {
        setTableData1((data?.data?.items || []).slice(0, 20));
        setTableData2((data?.data?.items || []).slice(20, 40));
        setTotal(Math.ceil((data?.data?.total || 0) / 40));
        if (init) {
          commEvent.onChagePage(1, Math.ceil((data?.data?.total || 0) / 40));
        }
      }
    },
    // 修改页码
    onChagePage: (num: number, count: number, jump?: boolean) => {
      if (currentPage === num) return;
      setCurrentPage(num);
      let _page: number = num - 2;
      if (num - 2 <= 1) {
        _page = 1;
      }
      if (num + 3 >= count) {
        _page = count - 4 <= 1 ? 1 : count - 4;
      }
      const pageData = [_page, _page + 1, _page + 2, _page + 3, _page + 4];
      if (count < 5) {
        setPage(pageData.slice(0, count));
      } else {
        setPage(pageData);
      }
      if (jumpPage && !jump) {
        setJumpPage("");
      }
      commEvent.getTableData(num);
    },
    // 查看详情
    onDetail: (item: any) => {
      router.push(`/detail/${item.id}.html`);
    },
    onBlur: (e: any) => {
      const _value = e.target.value;
      if (!_value) return;
      if (_value && +_value <= 0) {
        setJumpPage("1");
        commEvent.onChagePage(1, total, true);
        return;
      }
      if (_value >= total) {
        setJumpPage(total.toString());
        commEvent.onChagePage(total, total, true);
        return;
      }
      setJumpPage(_value);
      commEvent.onChagePage(+_value, total, true);
    },
  };

  // 初始化
  useEffect(() => {
    commEvent.getTableData(1, true);
  }, []);

  return (
    <div className="home-box">
      {/* 顶部 */}
      <div className="home_header">
        <div className="header_content">
          <div className="logo_text">
            <div className="logo_box">{config.text.slice(0, 1)}</div>
            <div className="logo_info">
              <div className="info_text">{config.text}</div>
              <div className="info_desc">{config.link}</div>
            </div>
          </div>
          <div className="header_tab" onClick={() => router.push("/")}>
            首页
          </div>
        </div>
      </div>
      {/* 内容 */}
      {total > 0 ? (
        <div className="home_container">
          {/* 内容 */}
          <div className="home_content">
            <div className="content_list">
              <div className="content_list_item">
                <div className="list_box">
                  {tableData1.map((item, index) => (
                    <div key={index} className="list_box_item">
                      <Image src={item?.cover} preview={false} width={15} height={20} />
                      <div className="list_box_text">
                        <Typography.Paragraph
                          ellipsis={{ rows: 1, showTooltip: true }}
                          className="ellipsis_text"
                          onClick={() => commEvent.onDetail(item)}
                        >
                          {item?.name || "-"}
                        </Typography.Paragraph>
                      </div>
                      <div className="list_box_time">
                        {item?.publish_time ? dayjs.unix(item.publish_time).format("YYYY-MM-DD") : "-"}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="list_line" />
                <div className="list_box">
                  {tableData2.map((item, index) => (
                    <div key={index} className="list_box_item">
                      <Image src={item?.cover} preview={false} width={15} height={20} />
                      <div className="list_box_text">
                        <Typography.Paragraph
                          ellipsis={{ rows: 1, showTooltip: true }}
                          className="ellipsis_text"
                          onClick={() => commEvent.onDetail(item)}
                        >
                          {item?.name || "-"}
                        </Typography.Paragraph>
                      </div>
                      <div className="list_box_time">
                        {item?.publish_time ? dayjs.unix(item.publish_time).format("YYYY-MM-DD") : "-"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="disclaimer">{disclaimer}</div>
          </div>
          {/* 分页 */}
          <div className="home_page">
            {page.map((item) => (
              <div
                key={item}
                className="page_current"
                style={currentPage === item ? { backgroundColor: "#ff6600", color: "#fff", fontWeight: "bold" } : {}}
                onClick={() => commEvent.onChagePage(item, total)}
              >
                {item}
              </div>
            ))}
            <div className="page_jump">
              前往
              <Input
                value={jumpPage}
                onChange={(value: any) => {
                  if (!value) {
                    setJumpPage("");
                    return;
                  }
                  if (+value >= 0) {
                    setJumpPage(value);
                  }
                }}
                onBlur={commEvent.onBlur}
                onPressEnter={commEvent.onBlur}
                style={{ width: 40 }}
              />
              页
            </div>
          </div>
        </div>
      ) : (
        <div className="null_data">
          <Empty />
        </div>
      )}
      {/* 底部 */}
      <div className="home-foot">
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
        <div className="foot_declare">建议您使用Chrome，Firefox、Edge，IE10及以上版本和360等主流浏览器浏览本网站</div>
      </div>
    </div>
  );
};
export default HomePage;
