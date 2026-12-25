/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import {
    describeError,
    logger,
    telemetry,
} from '@nordicsemiconductor/pc-nrfconnect-shared';

/**
 * Shared logs every nrfutil error, but only as part of sending it to telemetry:
 * https://github.com/nordicsemi/pc-nrfconnect-shared/blob/v263/src/telemetry/telemetry.ts#L81-L84
 * So log the error here only when telemetry is off, otherwise it is logged twice.
 *
 * TODO: Review and move this logic to shared: it should always log nrfutil errors,
 * regardless of the telemetry setting. Then remove this helper and its usages.
 *
 * @param {unknown} error the error thrown by an nrfutil operation
 * @returns {void}
 */
export default (error: unknown) => {
    if (!telemetry.getIsSendingTelemetry()) {
        logger.error(describeError(error));
    }
};
