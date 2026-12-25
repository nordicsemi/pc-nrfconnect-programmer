/*
 * Copyright (c) 2015 Nordic Semiconductor ASA
 *
 * SPDX-License-Identifier: LicenseRef-Nordic-4-Clause
 */

import {
    describeError,
    type Device,
    logger,
} from '@nordicsemiconductor/pc-nrfconnect-shared';
import { type Progress } from '@nordicsemiconductor/pc-nrfconnect-shared/nrfutil';
import { NrfutilDeviceLib } from '@nordicsemiconductor/pc-nrfconnect-shared/nrfutil/device';

import logErrorIfTelemetryOff from '../util/logErrorIfTelemetryOff';

export const performUpdate = async (
    device: Device,
    fileName: string,
    onProgress: (progress: Progress) => void,
    abortController: AbortController,
) => {
    logger.info('Modem DFU starts to write...');
    logger.info(`Writing ${fileName} to device ${device.serialNumber || ''}`);

    try {
        await NrfutilDeviceLib.program(
            device,
            fileName,
            onProgress,
            undefined,
            undefined,
            abortController,
        );

        logger.info('Modem DFU completed successfully!');
    } catch (e) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const error = e as any;
        let errorMsg = describeError(error);
        // The error itself is already logged by shared:
        // https://github.com/nordicsemi/pc-nrfconnect-shared/blob/v263/nrfutil/sandbox.ts#L363-L365
        // https://github.com/nordicsemi/pc-nrfconnect-shared/blob/v263/src/telemetry/TelemetrySenderInRenderer.ts#L92-L95
        logger.error('Modem DFU failed');
        logErrorIfTelemetryOff(error);
        if (error.error_code === 0x25b) {
            errorMsg =
                'Please make sure that the device is in MCUboot mode and try again.';
        }

        throw new Error(errorMsg);
    }
};
