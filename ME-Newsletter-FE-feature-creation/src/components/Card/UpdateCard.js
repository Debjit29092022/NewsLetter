import { DownOutlined } from "@ant-design/icons";
import { Col, Collapse, Row } from "antd";
import CollapsePanel from "antd/lib/collapse/CollapsePanel";
import shareIcon from "@/Assest/detail/share.svg";
import React from "react";
import Image from "next/image";

function UpdateCard({ data, iteration, share }) {
  const publish = data?.publish.slice(0, 10);
  return (
    <div className="update-card-main-container " style={{ padding: "10px" }}>
      <Collapse ghost>
        <CollapsePanel
          showArrow={false}
          header={
            <>
              <Row className="">
                <Col xs={20} className="heading">
                  {data?.title}
                </Col>
                <Col xs={4} className="amount-holder">
                  {share == true ? (
                    <Image src={shareIcon} />
                  ) : (
                    <span className="number">{iteration + 1}</span>
                  )}
                </Col>
              </Row>
              <Row className="space-between mt-12">
                {data?.country ? (
                  <Col className="region">{data?.country} </Col>
                ) : (
                  ""
                )}
                <Col className="date">{`${publish} |  ${data?.time_to_read} Minutes reading`}</Col>
              </Row>
            </>
          }
        >
          <Row
            dangerouslySetInnerHTML={{ __html: `${data?.content}` }}
            className="content mt-12"
          ></Row>
        </CollapsePanel>
      </Collapse>

      {/* <Row className="mt-20">
        <span className="read-more ">READ MORE</span>
        <DownOutlined />
      </Row> */}
    </div>
  );
}

export default UpdateCard;
