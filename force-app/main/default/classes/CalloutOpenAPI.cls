/**
 * @group        : Customer Service
 * @description  :
 * @author       : Hyeonjae Lee
 * Modifications Log
 * Ver   Date         Author         Modification
 * 1.0   04-08-2024   Hyeonjae Lee   Initial Version
 **/
public with sharing class CalloutOpenAPI {
    @AuraEnabled
    public static KinderResponseBody makeCallout(string sd, string sgg) {
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        string endpoint =
            'https://e-childschoolinfo.moe.go.kr/api/notice/basicInfo.do?key=921592de6bde4969b2e6176a0a1df476&sidoCode=' +
            sd +
            '&sggCode=' +
            sgg;
        request.setEndpoint(endpoint);
        request.setMethod('GET');

        try {
            HttpResponse response = http.send(request);

            KinderResponseBody responseBody = (KinderResponseBody) JSON.deserialize(
                response.getBody(),
                KinderResponseBody.class
            );

            System.debug(responseBody);
            System.debug(responseBody.kinderInfo);
            return responseBody;
        } catch (Exception e) {
            System.debug('Error: ' + e.getMessage());
            return null;
        }
    }

    public class KinderResponseBody {
        @AuraEnabled
        public String status;
        @AuraEnabled
        public List<KinderItem> kinderInfo;
    }

    public class KinderItem {
        @AuraEnabled
        public String key;
        @AuraEnabled
        public String kindername;
        @AuraEnabled
        public String addr;
    }
}
