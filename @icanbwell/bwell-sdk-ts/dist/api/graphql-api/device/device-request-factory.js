export class DeregisterDeviceRequestFactory {
    create(request) {
        return {
            deviceToken: request.data().deviceToken,
            platformName: "", //left empty because not needed to deregister
            applicationName: "", //left empty because not needed to deregister
            notificationPreference: false,
        };
    }
}
export class RegisterDeviceRequestFactory {
    create(request) {
        return Object.assign(Object.assign({}, request.data()), { notificationPreference: true });
    }
}
