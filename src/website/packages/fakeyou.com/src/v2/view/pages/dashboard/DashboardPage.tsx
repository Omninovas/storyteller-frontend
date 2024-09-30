import React from "react";
import {Component as Dashboard} from "../landing/Dashboard";
import { usePrefixedDocumentTitle } from "common/UsePrefixedDocumentTitle";
import { Container } from "components/common";

export function Component() {
  usePrefixedDocumentTitle("AI Tools");

  return (
    <Container type="panel">
      <Dashboard />
    </Container>
  );
}
