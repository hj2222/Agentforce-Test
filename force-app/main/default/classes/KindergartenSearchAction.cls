/**
 * @description Agentforce action that extracts sido/sgg codes from user intent
 *              and passes them to the Renderer LWC. The LWC handles the actual API call.
 */
public with sharing class KindergartenSearchAction {

    public class KinderParams {
        @InvocableVariable(label='Sido Code' description='시도 코드')
        public String sidoCode;

        @InvocableVariable(label='Sgg Code' description='시군구 코드')
        public String sggCode;
    }

    public class SearchRequest {
        @InvocableVariable(label='Sido Code' description='시도 코드 (e.g. 11 for 서울특별시)' required=true)
        public String sidoCode;

        @InvocableVariable(label='Sgg Code' description='시군구 코드 (e.g. 11140 for 중구)' required=true)
        public String sggCode;
    }

    public class SearchResponse {
        @InvocableVariable
        public KinderParams kinder_params;
    }

    @InvocableMethod(label='Search Kindergartens' description='Extracts kindergarten search parameters and passes them to the UI')
    public static List<SearchResponse> execute(List<SearchRequest> requests) {
        List<SearchResponse> responses = new List<SearchResponse>();
        for (SearchRequest req : requests) {
            KinderParams params = new KinderParams();
            params.sidoCode = req.sidoCode;
            params.sggCode = req.sggCode;
            SearchResponse res = new SearchResponse();
            res.kinder_params = params;
            responses.add(res);
        }
        return responses;
    }
}
