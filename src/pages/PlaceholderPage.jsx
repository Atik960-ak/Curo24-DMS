import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';

const PlaceholderPage = ({ moduleName, showToast }) => {
  return (
    <>
      <Helmet>
        <title>{moduleName} - CURO24 DMS</title>
        <meta name="description" content={`${moduleName} module for CURO24 DMS Healthcare Platform`} />
      </Helmet>
      
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{moduleName}</h1>
          <p className="text-muted-foreground mt-1">
            Healthcare management module
          </p>
        </div>

        <div className="medical-card p-8 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            {moduleName} module is under development and will be available soon!
          </p>
          <Button onClick={() => showToast(`${moduleName} feature`)}>
            Request This Feature
          </Button>
        </div>
      </div>
    </>
  );
};

export default PlaceholderPage;