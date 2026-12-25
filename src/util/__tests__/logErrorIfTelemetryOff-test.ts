/*
 * Copyright (c) 2026 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import { logger, telemetry } from '@nordicsemiconductor/pc-nrfconnect-shared';

import logErrorIfTelemetryOff from '../logErrorIfTelemetryOff';

describe('logErrorIfTelemetryOff', () => {
    const logError = jest.spyOn(logger, 'error').mockReturnValue(logger);
    const isSendingTelemetry = jest.spyOn(telemetry, 'getIsSendingTelemetry');

    beforeEach(() => {
        logError.mockClear();
    });

    it('logs the error if telemetry is off', () => {
        isSendingTelemetry.mockReturnValue(false);
        logErrorIfTelemetryOff(new Error('Device error'));

        expect(logError).toHaveBeenCalledTimes(1);
        expect(logError).toHaveBeenCalledWith('Error: Device error');
    });

    it('leaves logging to shared if telemetry is on', () => {
        isSendingTelemetry.mockReturnValue(true);
        logErrorIfTelemetryOff(new Error('Device error'));

        expect(logError).not.toHaveBeenCalled();
    });
});
