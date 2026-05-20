import type { CodeableConcept, Coding, Component, Extension, GroupedHealthDataResponse, ReferenceRange } from "../common/index.js";
/**
 * Response for grouped device metric data with paging information.
 *
 * @category Models
 * @title DeviceMetricGroupsResponse
 * @excerpt Response for grouped device metric data with paging information
 */
export type DeviceMetricGroupsResponse = GroupedHealthDataResponse<DeviceMetricGroup>;
/**
 * Represents a device metric group resource matching GraphQL structure.
 *
 * @category Models
 * @title DeviceMetricGroup
 * @excerpt Represents a device metric group resource matching GraphQL structure
 */
export interface DeviceMetricGroup {
    /**
     * Unique identifier for this device metric group.
     */
    id: string;
    /**
     * Human-readable name or label for the device metric group.
     */
    name: string;
    /**
     * Identifiers of the systems or sources from which this metric group originates.
     */
    source: string[];
    /**
     * Display names for the systems or sources associated with this metric group.
     */
    sourceDisplay: string[];
    /**
     * Date and time when the metric values in this group are effective.
     */
    effectiveDateTime: string;
    /**
     * References to related resources (e.g., encounters, devices, observations).
     */
    references: string[];
    /**
     * Clinical or operational categories that classify this device metric group.
     */
    category: CodeableConcept[];
    /**
     * Coding information that describes the type of device metric group.
     */
    coding: Coding;
    /**
     * Interpretations or qualitative assessments of the metric values.
     */
    interpretation: CodeableConcept[];
    /**
     * Value or payload for the device metric group, represented as an extension.
     */
    value: Extension;
    /**
     * Reference ranges that describe normal or expected metric value bounds.
     */
    referenceRange: ReferenceRange[];
    /**
     * Component metrics or sub-measurements that are part of this group.
     */
    component: Component[];
}
