import { DownOutlined } from "@ant-design/icons";
import { Col, Collapse, Divider, Row } from "antd";
import React from "react";
import ShareImage from "@/Assest/Card/share.svg";
import { UpOutlined } from "@ant-design/icons";
import Image from "next/image";
import CollapsePanel from "antd/lib/collapse/CollapsePanel";

function UpdateCard({ data, share }) {
  return (
    <div className="update-card-main-container mt-20">
      {data?.updates?.map((item, index) => (
        <Collapse ghost key={index}>
          <CollapsePanel
            showArrow={false}
            header={
              <>
                <Row className="">
                  <Col lg={20} className="heading">
                    {item?.title}
                  </Col>
                  <Col lg={4} className="amount-holder">
                    {share ? (
                      <Col>
                        <Image src={ShareImage} />
                      </Col>
                    ) : (
                      <span className="number">{index + 1}</span>
                    )}
                  </Col>
                </Row>
                <Row className="space-between mt-12">
                  {item?.region ? (
                    <Col className="region">{item?.region}</Col>
                  ) : (
                    ""
                  )}
                  <Col className="date">{item?.publish}</Col>
                </Row>
                <Divider />
              </>
            }
          >
            <Row className="content ">
              <div
                dangerouslySetInnerHTML={{ __html: `${item?.content}` }}
              ></div>
            </Row>
          </CollapsePanel>
        </Collapse>
      ))}
    </div>
  );
}

export default UpdateCard;
